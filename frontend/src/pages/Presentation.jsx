import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { slides, BG_MUSIC_YT_ID } from "@/lib/slidesData";
import SlideShell from "@/components/presentation/SlideShell";
import SlideRenderer from "@/components/presentation/SlideRenderer";
import SlideNavigator from "@/components/presentation/SlideNavigator";
import BackgroundMusic from "@/components/presentation/BackgroundMusic";

const Presentation = () => {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const current = slides[index];

  const go = useCallback(
    (i) => {
      setIndex((prev) => {
        const next = Math.max(0, Math.min(total - 1, i));
        return next === prev ? prev : next;
      });
    },
    [total]
  );

  const next = useCallback(() => {
    setIndex((i) => Math.min(total - 1, i + 1));
  }, [total]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      const key = e.key;
      if (
        key === "ArrowRight" ||
        key === "PageDown" ||
        key === " " ||
        key === "Spacebar"
      ) {
        e.preventDefault();
        next();
      } else if (key === "ArrowLeft" || key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (key === "Home") {
        e.preventDefault();
        go(0);
      } else if (key === "End") {
        e.preventDefault();
        go(total - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, total]);

  return (
    <main
      className="relative h-screen w-screen overflow-hidden"
      style={{ background: "var(--navy-deep)" }}
      data-testid="presentation-root"
    >
      <AnimatePresence mode="wait">
        <SlideShell
          key={current.id}
          bg={current.bg}
          variant={current.variant}
          slideId={current.id}
        >
          <SlideRenderer slide={current} />
        </SlideShell>
      </AnimatePresence>

      <SlideNavigator
        total={total}
        current={index}
        onPrev={prev}
        onNext={next}
        onGo={go}
      />

      <BackgroundMusic youtubeId={BG_MUSIC_YT_ID} />
    </main>
  );
};

export default Presentation;
