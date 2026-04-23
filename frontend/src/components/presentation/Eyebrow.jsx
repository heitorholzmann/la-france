import { motion } from "framer-motion";

export const Eyebrow = ({ children, delay = 0, centered = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      data-testid="eyebrow-label"
    >
      <span className="hairline w-10" />
      <span
        className="font-body uppercase tracking-[0.35em] text-[10px] sm:text-[11px]"
        style={{ color: "var(--gold-soft)" }}
      >
        {children}
      </span>
      <span className="hairline w-10" />
    </motion.div>
  );
};

export default Eyebrow;
