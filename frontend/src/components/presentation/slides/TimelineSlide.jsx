import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const TimelineSlide = ({ slide }) => {
  return (
    <div className="h-full flex flex-col">
      <div>
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="font-display mt-5 text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02]"
          style={{ color: "var(--cream)" }}
        >
          <span className="italic">Evolução </span>
          <span className="text-gold-gradient italic">Histórica</span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="h-[1px] w-20 mt-6 origin-left"
          style={{ background: "var(--gold)" }}
        />
      </div>

      <div className="relative mt-8 flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto pr-2 no-scrollbar">
          <div className="relative pl-16 md:pl-20">
            {/* Vertical gold line */}
            <div
              className="timeline-line absolute left-5 md:left-7 top-2 bottom-2 w-[2px]"
              aria-hidden="true"
            />

            <div className="space-y-7 pb-4">
              {slide.entries.map((e, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.09,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                  data-testid={`timeline-entry-${i}`}
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-[46px] md:-left-[54px] top-1 h-3 w-3 rounded-full"
                    style={{
                      background: "var(--gold)",
                      boxShadow: "0 0 0 3px rgba(212,175,55,0.18)",
                    }}
                  />
                  <div className="flex items-baseline gap-4">
                    <span
                      className="font-display italic text-2xl md:text-3xl shrink-0 min-w-[100px]"
                      style={{ color: "var(--gold)" }}
                    >
                      {e.year}
                    </span>
                    <h3
                      className="font-display text-lg md:text-xl"
                      style={{ color: "var(--cream)" }}
                    >
                      {e.title}
                    </h3>
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed mt-1 max-w-2xl"
                    style={{ color: "var(--cream-soft)" }}
                  >
                    {e.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineSlide;
