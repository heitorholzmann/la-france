import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const HeroSlide = ({ slide }) => {
  const isOutro = slide.variant === "outro";
  return (
    <div
      className={`flex flex-col ${isOutro ? "items-center text-center" : "items-start"} justify-center h-full w-full`}
    >
      <div className={isOutro ? "mx-auto" : ""}>
        <Eyebrow centered={isOutro}>{slide.eyebrow}</Eyebrow>
      </div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.15,
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`hero-title mt-6 text-[clamp(3.5rem,13vw,11rem)] ${isOutro ? "text-center" : ""}`}
      >
        {slide.titleLines.map((line, i) => (
          <span
            key={i}
            className="block text-gold-gradient"
            style={{
              filter:
                "drop-shadow(0 8px 30px rgba(0,0,0,0.45)) drop-shadow(0 2px 0 rgba(212,175,55,0.08))",
            }}
          >
            {line}
          </span>
        ))}
      </motion.h1>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-[1px] w-48 mt-10 origin-center"
        style={{ background: "var(--gold)" }}
      />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-body mt-6 text-base sm:text-lg md:text-lg max-w-xl"
        style={{ color: "var(--cream-soft)" }}
      >
        {slide.subtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="font-display italic mt-6 text-sm tracking-wide"
        style={{ color: "var(--gold-soft)", opacity: 0.85 }}
      >
        {slide.signature}
      </motion.div>
    </div>
  );
};

export default HeroSlide;
