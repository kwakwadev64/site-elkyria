import { motion } from "framer-motion";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const FadeUp = ({ children, delay = 0, className = "", testid }) => (
  <motion.div
    data-testid={testid}
    initial={{ opacity: 0, y: 40, scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionLabel = ({ children, testid }) => (
  <span data-testid={testid} className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] uppercase text-elkyria-blue">
    <span className="h-px w-8 bg-elkyria-blue" />
    {children}
  </span>
);

export const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="text-elkyria-blue">{suffix}</span>
    </span>
  );
};
