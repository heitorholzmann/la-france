import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const FoodGallery = ({ dishes }) => {
  const [index, setIndex] = useState(0);
  const dish = dishes[index];

  return (
    <div className="w-full" data-testid="food-gallery">
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-6 md:gap-10 items-center">
        {/* Image panel */}
        <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={dish.image}
              src={dish.image.startsWith('http') ? dish.image : `${process.env.PUBLIC_URL}${dish.image}`}
              alt={dish.name}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
          </AnimatePresence>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,18,28,0) 55%, rgba(10,18,28,0.65) 100%)",
            }}
          />
          {/* Golden frame */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              border: "1px solid rgba(212,175,55,0.35)",
            }}
          />
        </div>

        {/* Text panel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-sm p-7 md:p-9"
              data-testid={`dish-card-${dish.name.toLowerCase()}`}
            >
              <div
                className="font-body uppercase tracking-[0.3em] text-[10px] mb-3"
                style={{ color: "var(--gold-soft)" }}
              >
                {dish.origin}
              </div>
              <h3
                className="font-display text-3xl md:text-4xl leading-tight mb-4"
                style={{ color: "var(--cream)" }}
              >
                {dish.name}
              </h3>
              <div
                className="h-[1px] w-16 mb-5"
                style={{ background: "var(--gold)" }}
              />
              <p
                className="font-body text-sm md:text-base leading-relaxed"
                style={{ color: "var(--cream-soft)" }}
              >
                {dish.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dish list with dots */}
          <div className="mt-6 flex flex-col gap-2">
            {dishes.map((d, i) => (
              <button
                key={d.name}
                type="button"
                onClick={() => setIndex(i)}
                data-testid={`food-dot-${i}`}
                className="flex items-center gap-3 text-left group"
              >
                <span
                  className="h-[6px] rounded-full transition-all duration-500"
                  style={{
                    width: i === index ? 28 : 10,
                    background:
                      i === index
                        ? "var(--gold)"
                        : "rgba(244,235,208,0.25)",
                  }}
                />
                <span
                  className="font-body text-xs uppercase tracking-[0.25em] transition-colors"
                  style={{
                    color: i === index ? "var(--cream)" : "rgba(244,235,208,0.55)",
                  }}
                >
                  {d.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodGallery;
