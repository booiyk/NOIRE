interface MarqueeProps {
  items: string[];
  className?: string;
  separator?: string;
  slow?: boolean;
}

/**
 * Teks berjalan horizontal tanpa henti.
 * Animasi dimatikan otomatis oleh CSS ketika pengguna
 * mengaktifkan prefers-reduced-motion.
 */
export function Marquee({ items, className = "", separator = "•", slow = false }: MarqueeProps) {
  const sequence = [...items, ...items];

  return (
    <div className={`relative flex w-full overflow-hidden ${className}`}>
      <div
        aria-hidden
        className={`flex w-max shrink-0 items-center whitespace-nowrap ${
          slow ? "animate-marquee-slow" : "animate-marquee"
        }`}
      >
        {sequence.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className="label whitespace-nowrap px-5">{item}</span>
            <span aria-hidden className="text-[0.5rem] opacity-40">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
