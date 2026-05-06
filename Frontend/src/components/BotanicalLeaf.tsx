/**
 * Decorative botanical SVG — a single elegant leaf branch.
 * Use as background ornament. Inherits currentColor.
 */
export const BotanicalLeaf = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 200 300"
    className={className}
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
  >
    <path d="M100 10 C 100 80, 100 180, 100 290" />
    {/* leaves alternating */}
    {[40, 80, 120, 160, 220].map((y, i) => {
      const left = i % 2 === 0;
      const sx = left ? 100 : 100;
      const ex = left ? 30 : 170;
      const cx = left ? 50 : 150;
      return (
        <g key={y}>
          <path d={`M${sx} ${y} Q ${cx} ${y - 18}, ${ex} ${y - 4}`} />
          <path d={`M${sx} ${y} Q ${cx} ${y + 18}, ${ex} ${y - 4}`} />
          <path d={`M${sx} ${y} Q ${cx} ${y}, ${ex} ${y - 4}`} strokeWidth="0.5" opacity="0.6" />
        </g>
      );
    })}
  </svg>
);
