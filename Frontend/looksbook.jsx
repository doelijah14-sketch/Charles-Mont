import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eyebrow, MaskLines, Reveal } from "../components/site/Motion";

const LOOKS = [
  { no: "I", title: "Sandstone, late light", img: "/products/hero.webp", product: "darling-point-quarter-zip", label: "The Darling Point Quarter-Zip", wide: true },
  { no: "II", title: "Morning at the wharf", img: "/products/look-knit.webp", product: "watsons-bay-cable-knit", label: "The Watsons Bay Cable Knit" },
  { no: "III", title: "The coastal walk", img: "/products/look-rugby.webp", product: "bellevue-rugby", label: "The Bellevue Rugby" },
];

const Look = ({ look, i }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const flip = i % 2 === 1;
  return (
    <section ref={ref} className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-16 sm:px-10 lg:grid-cols-12 lg:py-24" data-testid={`look-${i}`}>
      <div className={`${look.wide ? "lg:col-span-8" : "lg:col-span-6"} ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
        <div className={`relative overflow-hidden bg-[#E8E4DC] ${look.wide ? "aspect-[3/2]" : "aspect-[4/5]"}`}>
          <motion.img style={{ y }} src={look.img} alt={look.title} className="absolute inset-0 h-[120%] w-full -translate-y-[10%] object-cover" loading="lazy" />
        </div>
      </div>
      <div className={`${look.wide ? "lg:col-span-4" : "lg:col-span-5"} ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-auto"}`}>
        <p className="font-display text-8xl font-light italic text-[#111110]/15">{look.no}</p>
        <h2 className="mt-2 font-display text-5xl font-light leading-[0.95] sm:text-6xl"><MaskLines inView lines={[look.title]} /></h2>
        <Reveal delay={0.15}>
          <p className="mt-6 font-mono-cm text-[11px] uppercase tracking-[0.24em] text-[#5C5852]">Wearing — {look.label}</p>
          <Link to={`/product/${look.product}`} className="btn-primary mt-8" data-testid={`look-shop-${i}`}>Shop this look</Link>
        </Reveal>
      </div>
    </section>
  );
};

export default function Lookbook() {
  return (
    <main className="pb-24 pt-[130px]" data-testid="lookbook-page">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <Eyebrow className="text-[#5C5852]">Lookbook — Collection I</Eyebrow>
        <h1 className="mt-4 font-display text-6xl font-light leading-[0.88] sm:text-[9vw]"><MaskLines lines={["The Harbour", <em key="e">Edit.</em>]} /></h1>
      </div>
      {LOOKS.map((l, i) => <Look key={l.no} look={l} i={i} />)}
      <div className="mx-auto max-w-[1600px] px-5 text-center sm:px-10">
        <Link to="/shop" className="btn-ghost" data-testid="lookbook-shop-all">Shop the full collection</Link>
      </div>
    </main>
  );
}
