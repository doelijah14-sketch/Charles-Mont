import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Logo } from "./Logo";
import { useCart } from "../../context/CartContext";
import { EASE } from "./Motion";

export const NAV = [
  { to: "/shop", label: "Shop", id: "shop" },
  { to: "/lookbook", label: "Lookbook", id: "lookbook" },
  { to: "/about", label: "The House", id: "about" },
  { to: "/contact", label: "Contact", id: "contact" },
];

const linkCls = ({ isActive }) =>
  `link-underline font-mono-cm text-[11px] uppercase tracking-[0.24em] ${isActive ? "is-active" : ""}`;

export const Header = () => {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 bg-[#141D2B] py-1.5 text-center font-mono-cm text-[10px] uppercase tracking-[0.3em] text-[#F4EFE6]">
        Delivering across Sydney, AUS only
      </div>
      <header className="fixed inset-x-0 top-[26px] z-50 border-b border-[#E2DDD5] bg-[#F7F5F0]/85 backdrop-blur-xl" data-testid="site-header">
        <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 py-3 sm:px-10">
          <nav className="hidden gap-8 lg:flex">
            {NAV.map((n) => (
              <NavLink key={n.id} to={n.to} className={linkCls} data-testid={`nav-link-${n.id}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button className="justify-self-start lg:hidden" onClick={() => setMenu(true)} data-testid="mobile-menu-open" aria-label="Open menu">
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <Link to="/" data-testid="header-logo-link" aria-label="Charles Mont home">
            <Logo compact />
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="group flex items-center gap-2 justify-self-end font-mono-cm text-[11px] uppercase tracking-[0.24em]"
            data-testid="header-bag-button"
          >
            <ShoppingBag className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
            <span className="hidden sm:inline">Bag</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#111110] px-1 text-[10px] text-[#F7F5F0]" data-testid="header-bag-count">
              {count}
            </span>
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-[#141D2B] px-6 pb-10 pt-6 text-[#F4EFE6]"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
            data-testid="mobile-menu"
          >
            <div className="flex items-center justify-between">
              <Logo compact light />
              <button onClick={() => setMenu(false)} data-testid="mobile-menu-close" aria-label="Close menu">
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-4">
              {[{ to: "/", label: "Home", id: "home" }, ...NAV].map((n, i) => (
                <div key={n.id} className="overflow-hidden">
                  <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.07 }}>
                    <Link to={n.to} className="font-display text-5xl italic" data-testid={`mobile-nav-${n.id}`}>
                      {n.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <p className="mt-auto font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#F4EFE6]/70">Sydney, Australia — Est. MMXXVI</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
