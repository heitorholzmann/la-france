import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const ColumnsThreeSlide = ({ slide }) => {
  return (
    <div>
      <div className="max-w-3xl">
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="font-display mt-5 text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02]"
          style={{ color: "var(--cream)" }}
        >
          <span className="italic">Influência </span>
          <span className="text-gold-gradient italic">de Massa</span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="h-[1px] w-20 my-6 origin-left"
          style={{ background: "var(--gold)" }}
        />
        {slide.intro && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-body text-sm md:text-base leading-relaxed"
            style={{ color: "var(--cream-soft)" }}
          >
            {slide.intro}
          </motion.p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-10">
        {slide.columns.map((col, i) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 + i * 0.14, duration: 0.75 }}
            className="glass rounded-sm p-6 md:p-7"
            data-testid={`influence-card-${i}`}
          >
            <div
              className="font-display italic text-3xl leading-none mb-4"
              style={{ color: "var(--gold)" }}
            >
              {col.icon || "✦"}
            </div>
            <h3
              className="font-display italic text-2xl md:text-3xl mb-3"
              style={{ color: "var(--cream)" }}
            >
              {col.title}
            </h3>
            <div
              className="h-[1px] w-10 mb-4"
              style={{ background: "var(--gold)", opacity: 0.7 }}
            />
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: "var(--cream-soft)" }}
            >
              {col.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ColumnsThreeSlide;
