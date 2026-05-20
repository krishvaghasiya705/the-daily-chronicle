const items = [
  "BREAKING — Creator newsrooms outpace legacy outlets in trust survey",
  "MARKETS — Attention economy hits new high",
  "CULTURE — The meme that moved a market",
  "TECH — AI anchors lose to a human in 4K",
  "OPINION — Letter from the algorithm",
  "INTERNET — Why the feed feels tired",
];

export function Ticker() {
  const full = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y-2 border-foreground bg-foreground text-background">
      <div className="flex items-center gap-2 px-4 py-2">
        <span className="kicker shrink-0 bg-breaking text-paper px-2 py-1">LIVE</span>
        <div className="overflow-hidden flex-1">
          <div className="ticker-track flex whitespace-nowrap gap-12">
            {full.map((t, i) => (
              <span key={i} className="kicker text-sm">
                {t} <span className="text-breaking mx-2">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
