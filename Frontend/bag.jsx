import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatAUD } from "../data/products";
import { BagLine, FREE_SHIP } from "../components/site/CartDrawer";
import { EASE, Eyebrow, MaskLines } from "../components/site/Motion";
import { scrollToTop } from "../components/site/SmoothScroll";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const field = "w-full border-b border-[#111110]/25 bg-transparent py-3 focus:border-[#111110] focus:outline-none transition-colors";
const EMPTY = { name: "", email: "", phone: "", address: "", suburb: "", postcode: "" };

const Confirmation = ({ order }) => (
  <motion.div className="py-16 text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }} data-testid="order-confirmation">
    <img src="/dog.png" alt="" className="mx-auto h-20 w-20" />
    <h1 className="mt-6 font-display text-5xl font-light sm:text-7xl"><em>Thank you.</em></h1>
    <p className="mt-4 text-[#5C5852]">Order <span className="font-mono-cm text-[#111110]" data-testid="order-number">{order.order_number}</span> is received. We'll email {order.email} to arrange payment and delivery in Sydney.</p>
    <Link to="/shop" className="btn-primary mt-10" data-testid="confirmation-continue">Continue shopping</Link>
  </motion.div>
);

export default function Bag() {
  const { items, update, subtotal, clear } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [delivery, setDelivery] = useState("courier");
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState(null);
  const shipping = delivery === "pickup" || subtotal >= FREE_SHIP ? 0 : 12;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await axios.post(`${API}/orders`, {
        ...form,
        delivery,
        items: items.map((i) => ({ id: i.id, name: i.name, colour: i.colourName, size: i.size, qty: i.qty })),
      });
      setOrder(data);
      clear();
      scrollToTop();
    } catch (err) {
      toast.error(err?.response?.data?.detail?.toString?.() || "Could not place order. Please check your details.");
    } finally {
      setBusy(false);
    }
  };

  if (order) return <main className="mx-auto max-w-3xl px-5 pt-[130px]"><Confirmation order={order} /></main>;

  return (
    <main className="mx-auto max-w-[1600px] px-5 pb-28 pt-[130px] sm:px-10" data-testid="bag-page">
      <Eyebrow className="text-[#5C5852]">Checkout</Eyebrow>
      <h1 className="mt-4 font-display text-6xl font-light leading-[0.9] sm:text-8xl"><MaskLines lines={["Your Bag"]} /></h1>
      {items.length === 0 ? (
        <div className="py-20" data-testid="bag-page-empty"><p className="font-display text-3xl italic">Your bag is empty.</p><Link to="/shop" className="btn-primary mt-8">Explore the collection</Link></div>
      ) : (
        <div className="mt-14 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">{items.map((i) => <BagLine key={i.key} item={i} update={update} />)}</div>
          <form onSubmit={submit} className="lg:col-span-5 lg:col-start-8" data-testid="checkout-form">
            <div className="grid gap-6 sm:grid-cols-2">
              <input required placeholder="Full name" value={form.name} onChange={set("name")} className={field} data-testid="checkout-name" />
              <input required type="email" placeholder="Email" value={form.email} onChange={set("email")} className={field} data-testid="checkout-email" />
              <input required placeholder="Phone" value={form.phone} onChange={set("phone")} className={field} data-testid="checkout-phone" />
              <input required placeholder="Postcode (NSW)" value={form.postcode} onChange={set("postcode")} className={field} data-testid="checkout-postcode" />
              <input required placeholder="Street address" value={form.address} onChange={set("address")} className={`${field} sm:col-span-2`} data-testid="checkout-address" />
              <input required placeholder="Suburb, Sydney" value={form.suburb} onChange={set("suburb")} className={`${field} sm:col-span-2`} data-testid="checkout-suburb" />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[["courier", "Sydney courier"], ["pickup", "Sydney pickup"]].map(([k, l]) => (
                <button type="button" key={k} onClick={() => setDelivery(k)} className={`border px-4 py-4 text-left text-sm transition-colors ${delivery === k ? "border-[#111110] bg-[#111110] text-[#F7F5F0]" : "border-[#E2DDD5]"}`} data-testid={`delivery-${k}`}>{l}</button>
              ))}
            </div>
            <div className="mt-8 space-y-2 border-t border-[#E2DDD5] pt-6 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatAUD(subtotal)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span data-testid="checkout-shipping">{shipping ? formatAUD(shipping) : "Complimentary"}</span></div>
              <div className="flex justify-between pt-2 font-display text-3xl"><span>Total</span><span data-testid="checkout-total">{formatAUD(subtotal + shipping)}</span></div>
            </div>
            <p className="mt-4 text-xs text-[#5C5852]">No payment is taken online yet — we confirm every order by email. Delivery within Sydney, AUS only.</p>
            <button disabled={busy} className="btn-primary mt-6 w-full justify-center py-5" data-testid="place-order-button">{busy ? "Placing order…" : "Place order"}</button>
          </form>
        </div>
      )}
    </main>
  );
}
