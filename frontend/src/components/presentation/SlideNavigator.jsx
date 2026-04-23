import { ChevronLeft, ChevronRight } from "lucide-react";

const pad = (n) => String(n).padStart(2, "0");

export const SlideNavigator = ({ total, current, onPrev, onNext, onGo }) => {
  return (
    <>
      {/* Logo — top left */}
      <div
        className="pointer-events-none absolute top-6 left-6 z-30 flex items-center gap-3"
        data-testid="brand-logo"
      >
        <div
          className="h-9 w-9 rounded-full flex items-center justify-center"
          style={{
            border: "1px solid var(--gold)",
            background: "rgba(15,34,52,0.5)",
            backdropFilter: "blur(12px)",
          }}
        >
          <span
            className="font-display italic text-lg"
            style={{ color: "var(--gold)" }}
          >
            F
          </span>
        </div>
        <div className="leading-tight hidden sm:block">
          <div
            className="font-display italic text-sm"
            style={{ color: "var(--cream)" }}
          >
            La France
          </div>
          <div
            className="font-body uppercase tracking-[0.3em] text-[9px]"
            style={{ color: "var(--gold-soft)" }}
          >
            Présentation
          </div>
        </div>
      </div>

      {/* Slide counter — top right */}
      <div
        className="absolute top-6 right-6 z-30 flex items-center gap-3"
        data-testid="slide-counter"
      >
        <span
          className="font-display text-2xl sm:text-3xl"
          style={{ color: "var(--gold)" }}
        >
          {pad(current + 1)}
        </span>
        <div
          className="h-[1px] w-8"
          style={{ background: "var(--gold-soft)", opacity: 0.6 }}
        />
        <span
          className="font-body text-xs tracking-[0.25em]"
          style={{ color: "var(--cream-soft)" }}
        >
          / {pad(total)}
        </span>
      </div>

      {/* Left arrow */}
      <button
        type="button"
        onClick={onPrev}
        disabled={current === 0}
        aria-label="Slide anterior"
        data-testid="nav-prev-btn"
        className="group absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 h-12 w-12 rounded-full flex items-center justify-center transition disabled:opacity-25 disabled:cursor-not-allowed"
        style={{
          border: "1px solid var(--gold-soft)",
          background: "rgba(15,34,52,0.5)",
          backdropFilter: "blur(14px)",
          color: "var(--gold)",
        }}
      >
        <ChevronLeft
          size={22}
          strokeWidth={1.2}
          className="transition-transform group-hover:-translate-x-0.5"
        />
      </button>

      {/* Right arrow */}
      <button
        type="button"
        onClick={onNext}
        disabled={current === total - 1}
        aria-label="Próximo slide"
        data-testid="nav-next-btn"
        className="group absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 h-12 w-12 rounded-full flex items-center justify-center transition disabled:opacity-25 disabled:cursor-not-allowed"
        style={{
          border: "1px solid var(--gold-soft)",
          background: "rgba(15,34,52,0.5)",
          backdropFilter: "blur(14px)",
          color: "var(--gold)",
        }}
      >
        <ChevronRight
          size={22}
          strokeWidth={1.2}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </button>

      {/* Dots — bottom center */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
        data-testid="nav-dots"
      >
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGo(i)}
            aria-label={`Ir para slide ${i + 1}`}
            data-testid={`nav-dot-${i}`}
            className={`nav-dot ${i === current ? "active" : ""}`}
          />
        ))}
      </div>
    </>
  );
};

export default SlideNavigator;
