import asyncio
from contextlib import suppress
from fastapi import FastAPI, APIRouter, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Literal, Optional, Annotated
from fastapi import HTTPException
from pydantic import BeforeValidator, AfterValidator
import re
import random
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# One entry per collection: every field a route filters, sorts or dedupes on. Add the index in the same edit as the query.
INDEXES: dict[str, list[IndexModel]] = {
    "status_checks": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("timestamp", DESCENDING)], name="timestamp_desc"),
    ],
    "orders": [IndexModel([("order_number", ASCENDING)], name="order_number", unique=True)],
    "newsletter": [IndexModel([("email", ASCENDING)], name="email", unique=True)],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:  # one at a time so a bad spec skips only itself
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:  # never block boot on an index; the log line names what to fix
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

PyObjectId = Annotated[str, BeforeValidator(str)]
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PRICES = {
    "paddington-cap": 79, "mosman-tee": 89, "rose-bay-polo": 119, "bellevue-rugby": 179,
    "woollahra-hoodie": 169, "darling-point-quarter-zip": 179, "watsons-bay-cable-knit": 229,
    "centennial-sweatpant": 139, "harbour-harrington": 289,
}
FREE_SHIP, COURIER_FEE = 200, 12


def check_email(v: str) -> str:
    v = v.strip().lower()
    if not EMAIL_RE.match(v):
        raise ValueError("Invalid email")
    return v


Email = Annotated[str, AfterValidator(check_email)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        return self.model_dump(by_alias=True, exclude={"id"})

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)


class OrderItemIn(BaseModel):
    id: str
    name: str
    colour: str
    size: str
    qty: int = Field(ge=1, le=20)


class OrderItem(OrderItemIn):
    price: int


class OrderIn(BaseModel):
    name: str = Field(min_length=1)
    email: Email
    phone: str = Field(min_length=6)
    address: str = Field(min_length=3)
    suburb: str = Field(min_length=2)
    postcode: str = Field(min_length=4, max_length=4)
    delivery: Literal["courier", "pickup"]
    items: List[OrderItemIn] = Field(min_length=1)


class Order(BaseDocument):
    order_number: str
    name: str
    email: Email
    phone: str
    address: str
    suburb: str
    postcode: str
    delivery: str
    items: List[OrderItem]
    subtotal: int
    shipping: int
    total: int
    status: str = "pending_confirmation"
    created_at: str


class Subscriber(BaseDocument):
    email: Email
    created_at: str


class EmailIn(BaseModel):
    email: Email


class ContactIn(BaseModel):
    name: str = Field(min_length=1)
    email: Email
    message: str = Field(min_length=1, max_length=4000)


class ContactMessage(BaseDocument):
    name: str
    email: Email
    message: str
    created_at: str


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


@api_router.post("/orders")
async def create_order(payload: OrderIn):
    if not payload.postcode.isdigit() or payload.postcode[0] != "2":
        raise HTTPException(400, "We currently deliver within Sydney, AUS only (NSW postcodes).")
    items = []
    for it in payload.items:
        if it.id not in PRICES:
            raise HTTPException(400, f"Unknown product {it.id}")
        items.append(OrderItem(**it.model_dump(), price=PRICES[it.id]))
    subtotal = sum(i.price * i.qty for i in items)
    shipping = 0 if payload.delivery == "pickup" or subtotal >= FREE_SHIP else COURIER_FEE
    order = Order(
        order_number=f"CM-{random.randint(100000, 999999)}",
        **payload.model_dump(exclude={"items"}),
        items=items, subtotal=subtotal, shipping=shipping, total=subtotal + shipping, created_at=now_iso(),
    )
    res = await db.orders.insert_one(order.to_mongo())
    order.id = str(res.inserted_id)
    return order.model_dump()


@api_router.post("/newsletter")
async def subscribe(payload: EmailIn):
    sub = Subscriber(email=payload.email, created_at=now_iso())
    await db.newsletter.update_one({"email": sub.email}, {"$setOnInsert": sub.to_mongo()}, upsert=True)
    return {"ok": True, "email": sub.email}


@api_router.post("/contact")
async def contact(payload: ContactIn):
    msg = ContactMessage(**payload.model_dump(), created_at=now_iso())
    await db.contact_messages.insert_one(msg.to_mongo())
    return {"ok": True}


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks(limit: int = Query(20, ge=1, le=100)):
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).sort("timestamp", -1).limit(limit).to_list(limit)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())  # background: a big index build must not block boot

@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()  # stop a build still running before its client closes
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
