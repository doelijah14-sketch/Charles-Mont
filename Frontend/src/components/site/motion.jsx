import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export const Reveal = ({ children, delay = 0, y = 40, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </M>
  );
};

const lineVariants = {
  hidden: { y: "110%" },
  show: (c) => ({ y: "0%", transition: { duration: 1.2, ease: EASE, delay: c } }),
};

export const MaskLines = ({ lines, className = "", lineClass = "", delay = 0, inView = false }) => (
  <motion.span
    className={`block ${className}`}
    initial="hidden"
    {...(inView ? { whileInView: "show", viewport: { once: true, amount: 0.1 } } : { animate: "show" })}
  >
    {lines.map((line, i) => (
      <span key={i} className="block overflow-hidden pb-[0.08em]">
        <motion.span className={`block ${lineClass}`} variants={lineVariants} custom={delay + i * 0.12}>
          {line}
        </motion.span>
      </span>
    ))}
  </motion.span>
);

export const Eyebrow = ({ children, className = "" }) => (
  <p className={`font-mono-cm text-[11px] uppercase tracking-[0.28em] ${className}`}>{children}</p>
);
