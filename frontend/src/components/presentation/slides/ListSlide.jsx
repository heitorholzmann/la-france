import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";

export const ListSlide = ({ slide }) => {
  return (
    <div>
      <div className="text-center">
        <Eyebrow centered>{slide.eyebrow}</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="font-display mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]"
          style={{ color: "var(--cream)" }}
        >
          <span className="italic text-gold-gradient">{slide.title}</span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="h-[1px] w-24 mx-auto mt-7 origin-center"
          style={{ background: "var(--gold)" }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-12">
        {slide.items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5 + i * 0.1,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass rounded-sm p-6 md:p-7 relative overflow-hidden"
            data-testid={`curio-card-${i}`}
          >
            <div className="flex items-start gap-5">
              <div
                className="font-display italic text-4xl leading-none shrink-0"
                style={{ color: "var(--gold)" }}
              >
                ✦
              </div>
              <div>
                <h3
                  className="font-display text-xl md:text-2xl mb-2 leading-tight"
                  style={{ color: "var(--cream)" }}
                >
                  {item.title}
                </h3>
                <div
                  className="h-[1px] w-10 mb-3"
                  style={{ background: "var(--gold)", opacity: 0.7 }}
                />
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "var(--cream-soft)" }}
                >
                  {item.text}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ListSlide;
