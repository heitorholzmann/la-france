import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const InfoSlide = ({ slide }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
      <div>
        <Eyebrow>{slide.eyebrow}</Eyebrow>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]"
          style={{ color: "var(--cream)" }}
        >
          <span className="italic">{slide.title.split(" ")[0]}</span>
          {slide.title.split(" ").slice(1).join(" ") && (
            <>
              {" "}
              <span className="text-gold-gradient">
                {slide.title.split(" ").slice(1).join(" ")}
              </span>
            </>
          )}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="h-[1px] w-20 my-7 origin-left"
          style={{ background: "var(--gold)" }}
        />

        <div className="space-y-5 max-w-xl">
          {slide.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.55 + i * 0.15,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-body text-sm md:text-base leading-relaxed"
              style={{ color: "var(--cream-soft)" }}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 md:gap-5">
        {slide.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7 + i * 0.12,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass rounded-sm p-6 md:p-7 relative overflow-hidden"
            data-testid={`stat-card-${i}`}
          >
            {/* Tiny gold corner tick */}
            <div
              className="absolute top-0 right-0 h-7 w-7"
              style={{
                background:
                  "linear-gradient(225deg, rgba(212,175,55,0.35) 0%, transparent 60%)",
              }}
            />
            <div
              className="font-display italic text-4xl md:text-5xl leading-none text-gold-gradient"
            >
              {s.value}
            </div>
            <div
              className="mt-3 h-[1px] w-8"
              style={{ background: "var(--gold)", opacity: 0.7 }}
            />
            <div
              className="mt-3 font-body uppercase tracking-[0.28em] text-[10px] md:text-[11px]"
              style={{ color: "var(--cream-soft)" }}
            >
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InfoSlide;
