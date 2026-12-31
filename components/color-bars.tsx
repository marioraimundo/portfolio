const bars = [
  "bg-reel-yellow",
  "bg-reel-violet",
  "bg-reel-plum",
  "bg-reel-gold",
  "bg-reel-purple",
  "bg-reel-deep",
];

export function ColorBars({ className = "" }: { className?: string }) {
  return (
    <div className={`flex w-full ${className}`} aria-hidden="true">
      {bars.map((bar) => (
        <div key={bar} className={`h-full flex-1 ${bar}`} />
      ))}
    </div>
  );
}
