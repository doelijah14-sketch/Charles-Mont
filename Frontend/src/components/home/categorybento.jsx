import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_COVER, PRODUCTS } from "../../data/products";
import { Eyebrow, MaskLines, Reveal } from "../site/Motion";

const TILES = [
  { cat: "Hoodies", cls: "md:col-span-6 md:row-span-2" },
  { cat: "Quarter-Zips", cls: "md:col-span-3" },
  { cat: "Knitwear", cls: "md:col-span-3" },
  { cat: "Rugby", cls: "md:col-span-3" },
  { cat: "Caps", cls: "md:col-span-3" },
  { cat: "Tees", cls: "md:col-span-3" },
  { cat: "Polos", cls: "md:col-span-3" },
  { cat: "Sweatpants", cls: "md:col-span-3" },
  { cat: "Outerwear", cls: "md:col-span-3" },
];

const colourCount = (cat) => PRODUCTS.filter((p) => p.category === cat).reduce((s, p) => s + p.variants.length, 0);

const Tile = ({ cat, cls, i }) => (
  <Reveal delay={(i % 4) * 0.06} className={`${cls} min-h-0`}>
    <Link
      to={`/shop?category=${encodeURIComponent(cat)}`}
      className="group relative block h-full min-h-[300px] overflow-hidden bg-[#E9E5DD]"
      data-testid={`bento-tile-${cat.toLowerCase()}`}
    >
      <img src={CATEGORY_COVER[cat]} alt={cat} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#111110]/55 to-transparent p-5 pt-16 text-[#F7F5F0]">
        <div>
          <p className={`font-display leading-none ${i === 0 ? "text-5xl sm:text-6xl" : "text-3xl"}`}>{cat}</p>
          <p className="mt-2 font-mono-cm text-[10px] uppercase tracking-[0.24em] text-[#F7F5F0]/85">{colourCount(cat)} colourways</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-[#F7F5F0]/60 transition-[background-color,color,transform] duration-500 group-hover:rotate-45 group-hover:bg-[#F7F5F0] group-hover:text-[#111110]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  </Reveal>
);

export const CategoryBento = () => (
  <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-32" data-testid="category-bento">
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <Eyebrow className="text-[#5C5852]">Nine categories</Eyebrow>
        <h2 className="mt-4 font-display text-5xl font-light leading-[0.95] sm:text-7xl">
          <MaskLines inView lines={["The wardrobe,", <em key="e">in full.</em>]} />
        </h2>
      </div>
      <Link to="/shop" className="btn-ghost self-start md:self-auto" data-testid="bento-view-all">View all pieces</Link>
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[340px] md:grid-cols-12">
      {TILES.map((t, i) => (
        <Tile key={t.cat} {...t} i={i} />
      ))}
    </div>
  </section>
);
