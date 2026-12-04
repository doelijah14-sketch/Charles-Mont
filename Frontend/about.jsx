import { Link } from "react-router-dom";
import { Eyebrow, MaskLines, Reveal } from "../components/site/Motion";
import { Logo } from "../components/site/Logo";

const PILLARS = [
  { n: "01", t: "One cut, many colours", d: "Each piece is designed once and offered in a considered palette — ecru, heritage navy, forest and oxblood." },
  { n: "02", t: "Embroidered, never printed", d: "Our wordmark and spaniel crest are stitched into every garment, small and quiet." },
  { n: "03", t: "Sydney first", d: "Designed in Sydney and, for now, delivered only within Sydney, Australia." },
];

export default function About() {
  return (
    <main className="pt-[130px]" data-testid="about-page">
      <section className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <Eyebrow className="text-[#5C5852]">The House of Charles Mont</Eyebrow>
        <h1 className="mt-4 font-display text-6xl font-light leading-[0.88] sm:text-[8vw]"><MaskLines lines={["Devoted,", "unhurried,", <em key="q">quietly elegant.</em>]} /></h1>
      </section>
      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden bg-[#E8E4DC]"><img src="/products/look-rugby.webp" alt="Charles Mont rugby on the Sydney coast" className="h-full w-full object-cover" /></div>
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed text-[#5C5852] lg:col-span-6 lg:col-start-7">
          <Reveal><p className="font-display text-3xl italic leading-snug text-[#111110]">Charles Mont began with a Cavalier King Charles spaniel — and an idea that the best clothes should feel like good company.</p></Reveal>
          <Reveal delay={0.1}><p>Established in MMXXVI in Sydney, Australia, the house makes a focused wardrobe of heritage essentials: caps, tees, polos, rugby shirts, hoodies, quarter-zips, knitwear, sweatpants and outerwear.</p></Reveal>
          <Reveal delay={0.2}><p>Every piece carries the spaniel crest or the CHARLES MONT wordmark, embroidered with restraint. Nothing loud. Nothing seasonal. Just pieces you reach for again and again.</p></Reveal>
          <Reveal delay={0.3}><div className="pt-6"><Logo /></div></Reveal>
        </div>
      </section>
      <section className="bg-[#141D2B] py-24 text-[#F4EFE6]">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-10 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <p className="font-mono-cm text-[11px] tracking-[0.28em] text-[#F4EFE6]/60">{p.n}</p>
              <p className="mt-4 font-display text-4xl font-light">{p.t}</p>
              <p className="mt-4 text-[#F4EFE6]/80">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1600px] px-5 py-24 text-center sm:px-10">
        <Link to="/shop" className="btn-primary" data-testid="about-shop-button">Explore the collection</Link>
      </section>
    </main>
  );
}
