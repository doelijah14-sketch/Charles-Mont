import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowLeft, Truck, MapPin } from "lucide-react";
import { getProduct, formatAUD, PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { Swatch, ProductCard } from "../components/site/ProductCard";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { EASE, Eyebrow, MaskLines } from "../components/site/Motion";

const Gallery = ({ product, variant, setColour }) => (
  <div className="grid gap-4 lg:grid-cols-[88px_1fr]">
    <div className="order-2 flex gap-3 lg:order-1 lg:flex-col">
      {product.variants.map((v) => (
        <button key={v.key} onClick={() => setColour(v.key)} className={`aspect-[4/5] w-20 overflow-hidden bg-[#E9E5DD] transition-opacity lg:w-full ${v.key === variant.key ? "ring-1 ring-[#111110]" : "opacity-60 hover:opacity-100"}`} data-testid={`pdp-thumb-${v.key}`}>
          <img src={v.image} alt={v.name} className="h-full w-full object-cover" />
        </button>
      ))}
    </div>
    <div className="group relative order-1 aspect-[4/5] overflow-hidden bg-[#E9E5DD] lg:order-2" data-testid="pdp-main-image">
      <AnimatePresence initial={false}>
        <motion.img key={variant.image} src={variant.image} alt={`${product.name} in ${variant.name}`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }} />
      </AnimatePresence>
    </div>
  </div>
);

export default function Product() {
  const { id } = useParams();
  const product = getProduct(id);
  const [params, setParams] = useSearchParams();
  const [size, setSize] = useState(product?.sizes.length === 1 ? product.sizes[0] : "");
  const { add } = useCart();

  if (!product) {
    return (
      <main className="grid min-h-[70vh] place-items-center pt-32 text-center" data-testid="pdp-not-found">
        <div><p className="font-display text-4xl italic">This piece has wandered off.</p><Link to="/shop" className="btn-primary mt-8">Back to shop</Link></div>
      </main>
    );
  }

  const variant = product.variants.find((v) => v.key === params.get("colour")) || product.variants[0];
  const setColour = (key) => setParams({ colour: key }, { replace: true });
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const addToBag = () => {
    if (!size) { toast.error("Please select a size."); return; }
    add({ id: product.id, name: product.name, price: product.price, colour: variant.key, colourName: variant.name, size, image: variant.image });
  };

  return (
    <main className="pt-[120px]" data-testid="product-page">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="link-underline inline-flex items-center gap-2 font-mono-cm text-[11px] uppercase tracking-[0.24em]" data-testid="pdp-back">
          <ArrowLeft className="h-3.5 w-3.5" /> {product.category}
        </Link>
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7"><Gallery product={product} variant={variant} setColour={setColour} /></div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[130px]">
              <Eyebrow className="text-[#5C5852]">{product.tagline}</Eyebrow>
              <h1 className="mt-4 font-display text-5xl font-light leading-[0.95] sm:text-6xl" data-testid="pdp-title">
                <MaskLines key={product.id} lines={[product.name]} />
              </h1>
              <p className="mt-4 text-xl" data-testid="pdp-price">{formatAUD(product.price)}</p>
              <p className="mt-6 leading-relaxed text-[#5C5852]">{product.description}</p>
              <div className="mt-8">
                <p className="font-mono-cm text-[11px] uppercase tracking-[0.24em]">Colour — <span data-testid="pdp-colour-name">{variant.name}</span></p>
                <div className="mt-3 flex gap-2">
                  {product.variants.map((v) => <Swatch key={v.key} variant={v} size="h-8 w-8" active={v.key === variant.key} onClick={() => setColour(v.key)} testId={`pdp-swatch-${v.key}`} />)}
                </div>
              </div>
              <div className="mt-8">
                <p className="font-mono-cm text-[11px] uppercase tracking-[0.24em]">Size</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button key={s} onClick={() => setSize(s)} className={`min-w-14 border px-4 py-3 text-sm transition-colors duration-300 ${size === s ? "border-[#111110] bg-[#111110] text-[#F7F5F0]" : "border-[#E2DDD5] hover:border-[#111110]"}`} data-testid={`pdp-size-${s.toLowerCase().replace(/\s/g, "-")}`}>{s}</button>
                  ))}
                </div>
              </div>
              <button onClick={addToBag} className="btn-primary mt-10 w-full justify-center py-5" data-testid="pdp-add-to-bag">Add to bag — {formatAUD(product.price)}</button>
              <div className="mt-6 space-y-2 text-sm text-[#5C5852]">
                <p className="flex items-center gap-2"><Truck className="h-4 w-4" /> Complimentary Sydney delivery over A$200</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Delivering within Sydney, AUS only</p>
              </div>
              <Accordion type="single" collapsible className="mt-8 border-t border-[#E2DDD5]">
                <AccordionItem value="details"><AccordionTrigger data-testid="pdp-acc-details">Details</AccordionTrigger><AccordionContent><ul className="list-disc space-y-1 pl-5 text-[#5C5852]">{product.details.map((d) => <li key={d}>{d}</li>)}</ul></AccordionContent></AccordionItem>
                <AccordionItem value="care"><AccordionTrigger data-testid="pdp-acc-care">Care</AccordionTrigger><AccordionContent className="text-[#5C5852]">Cold gentle wash inside out. Dry flat. Do not tumble dry. Cool iron away from embroidery.</AccordionContent></AccordionItem>
                <AccordionItem value="delivery"><AccordionTrigger data-testid="pdp-acc-delivery">Delivery & returns</AccordionTrigger><AccordionContent className="text-[#5C5852]">We deliver within Sydney, AUS only. Returns accepted within 14 days in original condition.</AccordionContent></AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-[1600px] px-5 py-28 sm:px-10" data-testid="pdp-related">
        <h2 className="mb-10 font-display text-4xl font-light sm:text-5xl"><em>Complete</em> the look</h2>
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">{related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
      </section>
    </main>
  );
}
