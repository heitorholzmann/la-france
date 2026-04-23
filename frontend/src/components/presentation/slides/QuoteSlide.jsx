import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const QuoteSlide = ({ slide }) => {
  return (
    <div className="max-w-4xl mx-auto text-center relative">
      <Eyebrow centered>{slide.eyebrow}</Eyebrow>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.9 }}
        className="relative mt-10"
      >
        {/* Left giant quote mark */}
        <div
          className="quote-mark absolute -left-4 -top-12 md:-left-16 md:-top-16 text-[10rem] md:text-[14rem] select-none"
          aria-hidden="true"
        >
          “
        </div>
        <div
          className="quote-mark absolute -right-4 -bottom-24 md:-right-16 md:-bottom-28 text-[10rem] md:text-[14rem] select-none"
          aria-hidden="true"
        >
          ”
        </div>

        <blockquote
          className="font-display italic text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.25] relative z-10"
          style={{ color: "var(--cream)" }}
        >
          {slide.quote}
        </blockquote>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="h-[1px] w-28 mx-auto mt-10 origin-center"
          style={{ background: "var(--gold)" }}
        />

        <div
          className="font-body uppercase tracking-[0.3em] text-[11px] mt-5"
          style={{ color: "var(--gold-soft)" }}
        >
          {slide.author}
        </div>
      </motion.div>
    </div>
  );
};

export default QuoteSlide;
