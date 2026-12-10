type StarProps = {
  className?: string;
};

export function Star({ className }: StarProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 0 L13.6 10.4 L24 12 L13.6 13.6 L12 24 L10.4 13.6 L0 12 L10.4 10.4 Z"
        fill="currentColor"
      />
    </svg>
  );
}

type WordmarkProps = {
  className?: string;
  animateStar?: boolean;
};

export function Wordmark({ className, animateStar = false }: WordmarkProps) {
  return (
    <span
      className={`inline-flex items-end font-sans font-semibold uppercase leading-none tracking-[0.32em] [font-stretch:125%] ${className ?? ""}`}
    >
      <span className="sr-only">Vespero</span>
      <span aria-hidden="true">VESPER</span>
      <span aria-hidden="true" className="relative">
        O
        <Star
          className={`absolute left-1/2 -top-[0.55em] size-[0.5em] -translate-x-1/2 text-gold ${animateStar ? "glint" : ""}`}
        />
      </span>
    </span>
  );
}
