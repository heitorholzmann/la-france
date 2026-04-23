import { motion } from "framer-motion";
import Eyebrow from "../Eyebrow";
import FoodGallery from "../FoodGallery";

export const FoodSlide = ({ slide }) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.3fr] gap-10 items-center">
      <div>
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end gap-4 mt-5"
        >
          <h2
            className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02]"
            style={{ color: "var(--cream)" }}
          >
            <span className="italic">Comida</span>{" "}
            <span className="text-gold-gradient">Típica</span>
          </h2>
          <img 
            src={`${process.env.PUBLIC_URL}/remy.png`} 
            alt="Remy" 
            className="w-24 md:w-32 xl:w-40 object-contain drop-shadow-2xl translate-y-4"
          />
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="h-[1px] w-16 my-6 origin-left"
          style={{ background: "var(--gold)" }}
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="font-body text-sm md:text-base leading-relaxed mb-4"
          style={{ color: "var(--cream-soft)" }}
        >
          {slide.intro}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="font-body text-sm md:text-base leading-relaxed"
          style={{ color: "var(--cream-soft)" }}
        >
          {slide.body}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <FoodGallery dishes={slide.dishes} />
      </motion.div>
    </div>
  );
};

export default FoodSlide;
