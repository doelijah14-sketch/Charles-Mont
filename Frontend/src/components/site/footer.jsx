import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { Crest } from "./Logo";
import { CATEGORIES } from "../../data/products";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await axios.post(`${API}/newsletter`, { email });
      toast.success("Welcome to the House of Charles Mont.");
      setEmail("");
    } catch {
      toast.error("Please enter a valid email.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="flex border-b border-[#F4EFE6]/40 pb-2" data-testid="newsletter-form">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="flex-1 bg-transparent py-2 text-[#F4EFE6] placeholder:text-[#F4EFE6]/50 focus:outline-none"
        data-testid="newsletter-email-input"
      />
      <button disabled={busy} className="group flex items-center gap-2 font-mono-cm text-[11px] uppercase tracking-[0.24em]" data-testid="newsletter-submit">
        Join <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
};

export const Footer = () => (
  <footer className="bg-[#141D2B] text-[#F4EFE6]" data-testid="site-footer">
    <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-20 sm:px-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="font-display text-4xl italic leading-tight sm:text-5xl">Letters from the harbour.</p>
        <p className="mt-4 max-w-sm text-sm text-[#F4EFE6]/75">New colours, Sydney releases and private previews — sent sparingly.</p>
        <div className="mt-8 max-w-md"><Newsletter /></div>
      </div>
      <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
        <div>
          <p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#F4EFE6]/60">Shop</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}><Link to={`/shop?category=${encodeURIComponent(c)}`} className="link-underline" data-testid={`footer-cat-${c.toLowerCase()}`}>{c}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#F4EFE6]/60">House</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li><Link to="/about" className="link-underline" data-testid="footer-about">Our Story</Link></li>
            <li><Link to="/lookbook" className="link-underline" data-testid="footer-lookbook">Lookbook</Link></li>
            <li><Link to="/contact" className="link-underline" data-testid="footer-contact">Contact</Link></li>
            <li><Link to="/bag" className="link-underline" data-testid="footer-bag">Your Bag</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-mono-cm text-[11px] uppercase tracking-[0.28em] text-[#F4EFE6]/60">Delivery</p>
          <p className="mt-5 text-sm text-[#F4EFE6]/80">We currently deliver within Sydney, AUS only. Complimentary on orders over A$200.</p>
        </div>
      </div>
    </div>
    <div className="overflow-hidden border-t border-[#F4EFE6]/15 px-6 pt-10 sm:px-10">
      <div className="mx-auto flex max-w-[1600px] items-end gap-4">
        <Crest light className="mb-[2vw] h-[11vw] w-[11vw] max-h-40 max-w-40" />
        <p className="whitespace-nowrap font-display text-[12.5vw] leading-[0.8] tracking-tight lg:text-[11.5vw] 2xl:text-[180px]">CHARLES MONT</p>
      </div>
      <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-2 py-6 font-mono-cm text-[10px] uppercase tracking-[0.24em] text-[#F4EFE6]/60 sm:flex-row">
        <span>© MMXXVI Charles Mont — Sydney, Australia</span>
        <span>Est. MMXXVI</span>
      </div>
    </div>
  </footer>
);
