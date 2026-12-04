import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatAUD } from "../../data/products";
import { EASE } from "./Motion";

export const FREE_SHIP = 200;

export const QtyControl = ({ item, update }) => (
  <div className="flex items-center border border-[#E2DDD5]">
    <button className="p-2 hover:bg-[#EFECE6]" onClick={() => update(item.key, item.qty - 1)} data-testid={`qty-dec-${item.key}`} aria-label="Decrease">
      <Minus className="h-3 w-3" />
    </button>
    <span className="w-8 text-center text-sm" data-testid={`qty-value-${item.key}`}>{item.qty}</span>
    <button className="p-2 hover:bg-[#EFECE6]" onClick={() => update(item.key, item.qty + 1)} data-testid={`qty-inc-${item.key}`} aria-label="Increase">
      <Plus className="h-3 w-3" />
    </button>
  </div>
);

export const BagLine = ({ item, update }) => (
  <div className="flex gap-4 border-b border-[#E2DDD5] py-5" data-testid={`bag-line-${item.key}`}>
    <img src={item.image} alt={item.name} className="h-28 w-[88px] bg-[#E9E5DD] object-cover" />
    <div className="flex flex-1 flex-col">
      <div className="flex justify-between gap-3">
        <p className="font-display text-xl leading-tight">{item.name}</p>
        <p className="text-sm">{formatAUD(item.price * item.qty)}</p>
      </div>
      <p className="mt-1 font-mono-cm text-[11px] uppercase tracking-[0.2em] text-[#5C5852]">
        {item.colourName} · {item.size}
      </p>
      <div className="mt-auto flex items-center justify-between pt-3">
        <QtyControl item={item} update={update} />
        <button className="link-underline text-xs uppercase tracking-[0.2em]" onClick={() => update(item.key, 0)} data-testid={`remove-${item.key}`}>
          Remove
        </button>
      </div>
    </div>
  </div>
);

export const CartDrawer = () => {
  const { items, open, setOpen, update, subtotal } = useCart();
  const left = Math.max(0, FREE_SHIP - subtotal);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[70] bg-[#111110]/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} data-testid="bag-overlay" />
          <motion.aside
            data-lenis-prevent
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-[460px] flex-col bg-[#F7F5F0]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: EASE }}
            data-testid="bag-drawer"
          >
            <div className="flex items-center justify-between border-b border-[#E2DDD5] px-6 py-5">
              <p className="font-display text-3xl">Your Bag</p>
              <button onClick={() => setOpen(false)} data-testid="bag-close" aria-label="Close bag">
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="px-6 pt-4">
              <p className="text-xs text-[#5C5852]" data-testid="bag-free-ship">
                {left > 0 ? `${formatAUD(left)} away from complimentary Sydney delivery` : "Complimentary Sydney delivery unlocked"}
              </p>
              <div className="mt-2 h-[2px] bg-[#E2DDD5]">
                <div className="h-full bg-[#141D2B] transition-[width] duration-700" style={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="py-20 text-center" data-testid="bag-empty">
                  <p className="font-display text-2xl italic">Your bag is empty.</p>
                  <Link to="/shop" onClick={() => setOpen(false)} className="btn-primary mt-8 inline-flex" data-testid="bag-empty-shop">
                    Explore the collection
                  </Link>
                </div>
              ) : (
                items.map((i) => <BagLine key={i.key} item={i} update={update} />)
              )}
            </div>
            {items.length > 0 && (
              <div className="border-t border-[#E2DDD5] px-6 py-6">
                <div className="flex justify-between font-display text-2xl">
                  <span>Subtotal</span>
                  <span data-testid="bag-subtotal">{formatAUD(subtotal)}</span>
                </div>
                <Link to="/bag" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full justify-center" data-testid="bag-checkout">
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
