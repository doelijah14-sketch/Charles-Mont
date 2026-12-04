import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CATEGORIES, COLOURS, PRODUCTS } from "../data/products";
import { ProductCard } from "../components/site/ProductCard";
import { Eyebrow, MaskLines } from "../components/site/Motion";

const COLOUR_FILTERS = [
  { key: "all", name: "All colours" },
  { key: "cream", name: "Ecru", match: ["cream"] },
  { key: "navy", name: "Navy", match: ["navy", "navy-stripe"] },
  { key: "forest", name: "Forest", match: ["forest", "forest-stripe"] },
  { key: "burgundy", name: "Oxblood", match: ["burgundy"] },
];

const Pill = ({ active, onClick, children, testId }) => (
  <button
    onClick={onClick}
    data-testid={testId}
    className={`whitespace-nowrap rounded-full border px-4 py-2 font-mono-cm text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${active ? "border-[#111110] bg-[#111110] text-[#F7F5F0]" : "border-[#E2DDD5] hover:border-[#111110]"}`}
  >
    {children}
  </button>
);

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const [colour, setColour] = useState("all");
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    const cf = COLOUR_FILTERS.find((c) => c.key === colour);
    let out = PRODUCTS.filter((p) => category === "All" || p.category === category);
    if (cf?.match) {
      out = out
        .filter((p) => p.variants.some((v) => cf.match.includes(v.key)))
        .map((p) => ({ ...p, variants: [...p.variants].sort((a, b) => cf.match.includes(b.key) - cf.match.includes(a.key)) }));
    }
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [category, colour, sort]);

  const setCat = (c) => (c === "All" ? setParams({}) : setParams({ category: c }));

  return (
    <main className="mx-auto max-w-[1600px] px-5 pb-28 pt-[130px] sm:px-10" data-testid="shop-page">
      <Eyebrow className="text-[#5C5852]">Collection I — {PRODUCTS.reduce((s, p) => s + p.variants.length, 0)} colourways</Eyebrow>
      <h1 className="mt-4 font-display text-6xl font-light leading-[0.9] sm:text-8xl" data-testid="shop-title">
        <MaskLines key={category} lines={[category === "All" ? "The Collection" : category]} />
      </h1>
      <div className="sticky top-[88px] z-30 -mx-5 mt-10 border-y border-[#E2DDD5] bg-[#F7F5F0]/90 px-5 py-4 backdrop-blur-xl sm:-mx-10 sm:px-10">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" data-lenis-prevent>
          {["All", ...CATEGORIES].map((c) => (
            <Pill key={c} active={category === c} onClick={() => setCat(c)} testId={`filter-category-${c.toLowerCase()}`}>{c}</Pill>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {COLOUR_FILTERS.map((c) => (
              <button key={c.key} onClick={() => setColour(c.key)} data-testid={`filter-colour-${c.key}`} className={`flex items-center gap-2 text-xs transition-opacity ${colour === c.key ? "opacity-100 underline underline-offset-4" : "opacity-60 hover:opacity-100"}`}>
                {c.key !== "all" && <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: COLOURS[c.key].hex }} />}
                {c.name}
              </button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-[#E2DDD5] bg-transparent px-3 py-2 text-xs uppercase tracking-[0.15em] focus:outline-none" data-testid="shop-sort-select">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      <p className="mt-8 text-sm text-[#5C5852]" data-testid="shop-count">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => <ProductCard key={`${p.id}-${colour}`} product={p} index={i} />)}
      </div>
      {list.length === 0 && <p className="py-20 text-center font-display text-3xl italic" data-testid="shop-empty">No pieces in this colour yet.</p>}
    </main>
  );
}
