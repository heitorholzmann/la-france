import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const ColumnsSlide = ({ slide }) => {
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
          <span className="italic">Os </span>
          <span className="text-gold-gradient italic">Paradoxos</span>
          <span style={{ color: "var(--cream)" }}> da França</span>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 mt-10">
        {slide.columns.map((col, i) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 + i * 0.15, duration: 0.75 }}
            className="glass rounded-sm p-7 md:p-8"
            data-testid={`column-card-${i}`}
          >
            <div className="flex items-baseline gap-3 mb-4">
              <span
                className="font-display italic text-3xl md:text-4xl"
                style={{ color: "var(--gold)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="font-display text-2xl md:text-3xl"
                style={{ color: "var(--cream)" }}
              >
                {col.title}
              </h3>
            </div>
            <div
              className="h-[1px] w-12 mb-5"
              style={{ background: "var(--gold)", opacity: 0.75 }}
            />
            <ul className="space-y-3">
              {col.items.map((it, j) => (
                <li
                  key={j}
                  className="font-body text-sm md:text-[15px] leading-relaxed flex gap-3"
                  style={{ color: "var(--cream-soft)" }}
                >
                  <span
                    className="shrink-0 mt-[9px] h-[4px] w-[4px] rounded-full"
                    style={{ background: "var(--gold)" }}
                  />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ColumnsSlide;
