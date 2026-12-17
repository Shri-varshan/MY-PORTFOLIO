import { useReducedMotion } from './motion-primitives';

/** High-contrast Psycho crimson/black infinite marquee divider. */
export default function Marquee({
  items,
  variant = 'dark',
  className = '',
}: {
  items: string[];
  variant?: 'dark' | 'red';
  className?: string;
}) {
  const reduced = useReducedMotion();
  const row = [...items, ...items, ...items];
  const isRed = variant === 'red';
  return (
    <div
      className={`relative overflow-hidden border-y py-4 ${
        isRed ? 'border-black/25 bg-[#e60000] text-black' : 'border-[#ff0a0a]/30 bg-black text-white'
      } ${className}`}
      aria-hidden
    >
      <div
        className={`flex w-max items-center gap-10 whitespace-nowrap pr-10 ${
          reduced ? '' : 'animate-[marquee_24s_linear_infinite]'
        }`}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-2xl tracking-[0.04em] uppercase sm:text-3xl">
              {item}
            </span>
            <span className={`font-display text-2xl sm:text-3xl ${isRed ? 'text-black' : 'text-[#ff0a0a]'}`}>
              ★
            </span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }
      @media (prefers-reduced-motion: reduce) { [style*="marquee"] { animation: none !important; } }`}</style>
    </div>
  );
}
