// Art deco corner ornaments rendered as inline SVG — subtle and elegant.
const CornerSVG = () => (
  <svg viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M4 4 L36 4"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M4 4 L4 36"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M4 12 L12 12 L12 4"
      stroke="currentColor"
      strokeWidth="0.6"
      opacity="0.55"
    />
    <path
      d="M18 4 L18 10 M24 4 L24 8"
      stroke="currentColor"
      strokeWidth="0.6"
      opacity="0.4"
    />
    <path
      d="M4 18 L10 18 M4 24 L8 24"
      stroke="currentColor"
      strokeWidth="0.6"
      opacity="0.4"
    />
    <circle cx="14" cy="14" r="1.3" fill="currentColor" opacity="0.85" />
  </svg>
);

export const DecoCorners = () => (
  <>
    <div className="deco-corner top-4 left-4" data-testid="deco-corner-tl">
      <CornerSVG />
    </div>
    <div
      className="deco-corner top-4 right-4"
      style={{ transform: "scaleX(-1)" }}
      data-testid="deco-corner-tr"
    >
      <CornerSVG />
    </div>
    <div
      className="deco-corner bottom-4 left-4"
      style={{ transform: "scaleY(-1)" }}
      data-testid="deco-corner-bl"
    >
      <CornerSVG />
    </div>
    <div
      className="deco-corner bottom-4 right-4"
      style={{ transform: "scale(-1,-1)" }}
      data-testid="deco-corner-br"
    >
      <CornerSVG />
    </div>
  </>
);

export default DecoCorners;
