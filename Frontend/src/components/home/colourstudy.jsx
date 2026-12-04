import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { getProduct, formatAUD } from "../../data/products";
import { EASE, Eyebrow, MaskLines } from "../site/Motion";
import { Swatch } from "../site/ProductCard";

const product = getProduct("woollahra-hoodie");

export const ColourStudy = () => {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const variant = product.variants[idx];

  useEffect(() => {
    if (!auto) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % product.variants.length), 3200);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section className="bg-[#141D2B] py-24 text-[#F4EFE6] lg:py-32" data-testid="colour-study">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="text-[#F4EFE6]/70">Colour study — No. 01</Eyebrow>
          <h2 className="mt-5 font-display text-5xl font-light leading-[0.95] sm:text-7xl">
            <MaskLines inView lines={["One garment.", <em key="f">Four expressions.</em>]} />
          </h2>
          <p className="mt-6 max-w-md text-[#F4EFE6]/80">
            Every Charles Mont piece is made in the same cut, the same weight and the same embroidery — only the colour changes. Choose yours.
          </p>
          <div className="mt-10 flex items-center gap-2">
            {product.variants.map((v, i) => (
              <Swatch key={v.key} dark variant={v} size="h-8 w-8" active={i === idx} onClick={() => { setAuto(false); setIdx(i); }} testId={`colour-study-swatch-${v.key}`} />
            ))}
          </div>
          <div className="mt-6 h-16 overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.p key={variant.key} className="font-display text-5xl italic" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%", position: "absolute" }} transition={{ duration: 0.7, ease: EASE }} data-testid="colour-study-name">
                {variant.name}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link to={`/product/${product.id}?colour=${variant.key}`} className="btn-light" data-testid="colour-study-shop">
              Shop the hoodie — {formatAUD(product.price)}
            </Link>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[620px] overflow-hidden bg-[#E8E4DC]">
            <AnimatePresence initial={false}>
              <motion.img
                key={variant.image}
                src={variant.image}
                alt={`${product.name} in ${variant.name}`}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
              />
            </AnimatePresence>
            <span className="absolute left-4 top-4 font-mono-cm text-[10px] uppercase tracking-[0.24em] text-[#111110]">
              {String(idx + 1).padStart(2, "0")} / {String(product.variants.length).padStart(2, "0")}
            </span>
          </div>
          <div className="mx-auto mt-4 grid max-w-[620px] grid-cols-4 gap-3">
            {product.variants.map((v, i) => (
              <button key={v.key} onClick={() => { setAuto(false); setIdx(i); }} className={`aspect-square overflow-hidden bg-[#E8E4DC] transition-opacity duration-300 ${i === idx ? "opacity-100 ring-1 ring-[#F4EFE6]" : "opacity-50 hover:opacity-90"}`} data-testid={`colour-study-thumb-${v.key}`}>
                <img src={v.image} alt={v.name} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
