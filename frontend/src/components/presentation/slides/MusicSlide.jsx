import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";
import MusicPlayer from "../MusicPlayer";

export const MusicSlide = ({ slide }) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.35fr] gap-10 items-center">
      <div>
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-5 text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02]"
          style={{ color: "var(--cream)" }}
        >
          <span className="italic">Músicas</span>{" "}
          <span style={{ color: "var(--cream)" }}>&</span>{" "}
          <span className="text-gold-gradient">Danças</span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="h-[1px] w-16 my-6 origin-left"
          style={{ background: "var(--gold)" }}
        />
        <div className="space-y-4 max-w-lg">
          {slide.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.15, duration: 0.7 }}
              className="font-body text-sm md:text-base leading-relaxed"
              style={{ color: "var(--cream-soft)" }}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <MusicPlayer playlist={slide.playlist} />
      </motion.div>
    </div>
  );
};

export default MusicSlide;
