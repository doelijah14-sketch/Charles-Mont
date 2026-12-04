import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./Motion";

const seen = typeof window !== "undefined" && sessionStorage.getItem("cm_intro") === "1";
export const INTRO_DELAY = seen ? 0.15 : 1.9;

export const Intro = () => {
  const [show, setShow] = useState(!seen);

  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("cm_intro", "1");
    }, 1700);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          data-testid="intro-curtain"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141D2B] text-[#F4EFE6]"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: EASE }}>
            <img src="/dog.png" alt="" className="crest-light h-24 w-24" />
          </motion.div>
          <div className="mt-6 overflow-hidden">
            <motion.p
              className="font-display text-3xl tracking-[0.2em]"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            >
              CHARLES MONT
            </motion.p>
          </div>
          <motion.div
            className="mt-4 h-px bg-[#F4EFE6]/60"
            initial={{ width: 0 }}
            animate={{ width: 180 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
