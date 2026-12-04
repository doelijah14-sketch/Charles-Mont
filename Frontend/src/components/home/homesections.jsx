import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { getProduct } from "../../data/products";
import { ProductCard } from "../site/ProductCard";
import { EASE, Eyebrow, MaskLines, Reveal } from "../site/Motion";

const FEATURED = ["darling-point-quarter-zip", "watsons-bay-cable-knit", "bellevue-rugby", "rose-bay-polo"].map(getProduct);

export const Featured = () => (
  <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-32" data-testid="featured-section">
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <Eyebrow className="text-[#5C5852]">The essentials</Eyebrow>
        <h2 className="mt-4 font-display text-5xl font-light leading-[0.95] sm:text-7xl">
          <MaskLines inView lines={["Pieces to", <em key="k">keep for good.</em>]} />
        </h2>
      </div>
      <Link to="/shop" className="btn-ghost self-start md:self-auto" data-testid="featured-view-all">Shop everything</Link>
    </div>
    <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURED.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
    </div>
  </section>
);

export const Story = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="bg-[#EFECE6]" data-testid="story-section">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-24 sm:px-10 lg:grid-cols-12 lg:py-32">
        <motion.div className="relative lg:col-span-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1 }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[999px] bg-[#E8E4DC]">
            <motion.img style={{ y }} src="/products/look-knit.webp" alt="Charles Mont cable knit by the Sydney harbour" className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover" loading="lazy" />
          </div>
        </motion.div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Eyebrow className="text-[#5C5852]">The House</Eyebrow>
          <h2 className="mt-5 font-display text-5xl font-light leading-[0.95] sm:text-6xl">
            <MaskLines inView lines={["Named for a", "loyal companion.", <em key="s">Made in Sydney.</em>]} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md leading-relaxed text-[#5C5852]">
              The Cavalier King Charles spaniel has stood beside gentlemen for centuries — devoted, unhurried, quietly elegant. Charles Mont carries that spirit into a modern Sydney wardrobe: considered pieces, quietly embroidered, meant to be worn for years.
            </p>
            <Link to="/about" className="btn-primary mt-10" data-testid="story-about-button">Read our story</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export const SydneyCap = () => {
  const cap = getProduct("paddington-cap");
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-32" data-testid="sydney-cap-section">
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="text-[#5C5852]">Sydney exclusive</Eyebrow>
          <h2 className="mt-5 font-display text-6xl font-light leading-[0.9] sm:text-8xl">
            <MaskLines inView lines={["Only in", <em key="o">Sydney, AUS.</em>]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-sm leading-relaxed text-[#5C5852]">{cap.description}</p>
            <Link to={`/product/${cap.id}`} className="btn-primary mt-10" data-testid="sydney-cap-shop">Shop the Paddington Cap</Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:col-span-7">
          {cap.variants.map((v, i) => (
            <motion.div key={v.key} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: i ? 40 : 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.1, ease: EASE, delay: i * 0.15 }}>
              <Link to={`/product/${cap.id}?colour=${v.key}`} className="group block aspect-[4/5] overflow-hidden bg-[#E9E5DD]" data-testid={`sydney-cap-${v.key}`}>
                <img src={v.image} alt={`Paddington Cap in ${v.name}`} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.06]" loading="lazy" />
              </Link>
              <p className="mt-3 font-mono-cm text-[11px] uppercase tracking-[0.24em] text-[#5C5852]">{v.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
