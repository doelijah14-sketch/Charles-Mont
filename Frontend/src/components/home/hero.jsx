import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE, Eyebrow, MaskLines } from "../site/Motion";
import { INTRO_DELAY } from "../site/Intro";

const CrestBadge = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [18, -18]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), { stiffness: 120, damping: 14 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  return (
    <div className="[perspective:800px]" onMouseMove={move} onMouseLeave={reset} data-testid="hero-crest-badge">
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative grid h-36 w-36 place-items-center rounded-full bg-[#F7F5F0] shadow-[0_30px_60px_-20px_rgba(17,17,16,0.35)] sm:h-44 sm:w-44 [transform-style:preserve-3d]">
        <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
          <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
          <text className="fill-[#111110] font-mono-cm" style={{ fontSize: 12.5, letterSpacing: 4.6 }}>
            <textPath href="#circ">CHARLES MONT · SYDNEY AUS · EST. MMXXVI ·</textPath>
          </text>
        </svg>
        <img src="/dog.png" alt="" className="h-16 w-16 sm:h-20 sm:w-20 [transform:translateZ(40px)]" />
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const d = INTRO_DELAY;

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#F7F5F0] pt-[110px]" data-testid="hero-section">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-16 sm:px-10 lg:grid-cols-12 lg:pb-24">
        <div className="flex flex-col lg:col-span-7">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: d }}>
            <Eyebrow className="text-[#5C5852]">Collection I — The Harbour Edit</Eyebrow>
          </motion.div>
          <motion.h1 style={{ y: wordY }} className="mt-6 font-display font-light leading-[0.82] tracking-[-0.02em] text-[#111110]" data-testid="hero-title">
            <MaskLines lines={["Charles", "Mont"]} delay={d} lineClass="text-[26vw] lg:text-[14.5vw] 2xl:text-[230px]" />
            <span className="sr-only">Charles Mont</span>
          </motion.h1>
          <motion.div
            className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between lg:mt-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: d + 0.5 }}
          >
            <div className="max-w-lg">
              <p className="font-display text-2xl italic leading-snug sm:text-3xl">Quiet heritage, cut for the harbour.</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
                Embroidered essentials in ecru, heritage navy, forest and oxblood. Designed and delivered in Sydney, Australia.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/shop" className="btn-primary group" data-testid="hero-shop-button">
                  Shop the collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/lookbook" className="btn-ghost" data-testid="hero-lookbook-button">View lookbook</Link>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="relative lg:col-span-5">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-[#E8E4DC] lg:aspect-auto lg:h-[78vh] lg:max-h-[820px]"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.4, ease: EASE, delay: d + 0.15 }}
          >
            <motion.img src="/products/hero.webp" alt="Charles Mont quarter-zip in Sydney sandstone light" style={{ y: imgY }} className="absolute inset-0 h-[115%] w-full scale-[1.02] object-cover object-[78%_center]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/35 via-transparent to-transparent" />
            <p className="absolute bottom-6 right-6 font-mono-cm text-[10px] uppercase tracking-[0.28em] text-[#F7F5F0]">The Darling Point Quarter-Zip</p>
          </motion.div>
          <motion.div
            className="absolute -bottom-6 left-4 sm:-left-10 lg:-left-16"
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: d + 0.8 }}
          >
            <CrestBadge />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
