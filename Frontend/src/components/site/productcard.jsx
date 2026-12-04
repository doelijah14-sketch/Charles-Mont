import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { formatAUD } from "../../data/products";

export const Swatch = ({ variant, active, onClick, onHover, size = "h-4 w-4", testId, dark = false }) => (
  <button
    type="button"
    onClick={onClick}
    onMouseEnter={onHover}
    aria-label={variant.name}
    title={variant.name}
    data-testid={testId}
    className={`rounded-full p-[3px] ring-1 transition-[box-shadow,transform] duration-300 hover:scale-110 ${active ? (dark ? "ring-[#F4EFE6]" : "ring-[#111110]") : "ring-transparent"}`}
  >
    <span className={`block rounded-full border ${dark ? "border-[#F4EFE6]/40" : "border-black/10"} ${size}`} style={{ background: variant.hex }} />
  </button>
);

export const ProductCard = ({ product, index = 0 }) => {
  const [idx, setIdx] = useState(0);
  const variant = product.variants[idx];
  return (
    <motion.article
      className="group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.08 }}
      data-testid={`product-card-${product.id}`}
    >
      <Link to={`/product/${product.id}?colour=${variant.key}`} className="relative block aspect-[4/5] overflow-hidden bg-[#E9E5DD]" data-testid={`product-card-link-${product.id}`}>
        <AnimatePresence initial={false}>
          <motion.img
            key={variant.image}
            src={variant.image}
            alt={`${product.name} in ${variant.name}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
        {product.badge && (
          <span className="absolute left-3 top-3 bg-[#F7F5F0]/90 px-2.5 py-1 font-mono-cm text-[10px] uppercase tracking-[0.2em]">{product.badge}</span>
        )}
        <span className="absolute inset-x-3 bottom-3 translate-y-3 bg-[#111110] py-3 text-center font-mono-cm text-[11px] uppercase tracking-[0.24em] text-[#F7F5F0] opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View piece
        </span>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-tight sm:text-2xl">{product.name}</h3>
          <p className="mt-1 font-mono-cm text-[11px] uppercase tracking-[0.2em] text-[#5C5852]">{variant.name}</p>
        </div>
        <p className="text-sm" data-testid={`product-price-${product.id}`}>{formatAUD(product.price)}</p>
      </div>
      <div className="mt-3 flex gap-1">
        {product.variants.map((v, i) => (
          <Swatch key={v.key} variant={v} active={i === idx} onClick={() => setIdx(i)} onHover={() => setIdx(i)} testId={`card-swatch-${product.id}-${v.key}`} />
        ))}
      </div>
    </motion.article>
  );
};
