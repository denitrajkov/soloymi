/**
 * Decorative tapered "speed lines" inspired by the logo's trailer.
 * Color comes from `currentColor`, so set it with a text-* class.
 */
export default function SpeedLines({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 600 160"
      preserveAspectRatio="none"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden
      focusable="false"
    >
      <g fill="currentColor">
        <path d="M0 150 L600 10 L600 26 Z" />
        <path d="M90 150 L600 46 L600 60 Z" />
        <path d="M180 150 L600 82 L600 94 Z" />
        <path d="M270 150 L600 116 L600 126 Z" />
      </g>
    </svg>
  );
}
