import { motion } from "framer-motion";
import DecoCorners from "./DecoCorner";

/**
 * SlideShell — full-bleed wrapper that places a ken-burns background image,
 * a navy vignette, grain, art-deco corners, and the slide content on top.
 */
export const SlideShell = ({ bg, children, variant = "default", slideId }) => {
  return (
    <motion.section
      key={slideId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 overflow-hidden grain"
      style={{ background: "var(--navy-deep)" }}
      data-testid={`slide-${slideId}`}
    >
      {/* Ken Burns background image */}
      {bg && (
        <div className="absolute inset-0 overflow-hidden">
          <img
            key={bg}
            src={bg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover kb-anim"
            style={{ willChange: "transform" }}
            draggable={false}
          />
        </div>
      )}

      {/* Navy vignette overlay */}
      <div className="absolute inset-0 vignette" />

      {/* Stronger darkening for outro hero */}
      {variant === "outro" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,18,28,0.55) 0%, rgba(10,18,28,0.85) 100%)",
          }}
        />
      )}

      {/* Art-deco corner frame */}
      <DecoCorners />

      {/* Content */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16 md:py-20">
        <div className="w-full max-w-[1280px] h-full flex flex-col justify-center">
          {children}
        </div>
      </div>
    </motion.section>
  );
};

export default SlideShell;
