const rings = [
  { size: "130%", rotate: "0deg", cls: "animate-atom", border: "border-violet/15", nodes: [{ color: "var(--violet)", size: 6, delay: "0s" }] },
  { size: "105%", rotate: "62deg", cls: "animate-atom-reverse", border: "border-orange/20", nodes: [{ color: "var(--orange)", size: 5, delay: "1.5s" }] },
  { size: "150%", rotate: "-48deg", cls: "animate-atom", border: "border-purple/10", nodes: [{ color: "var(--purple)", size: 4, delay: "3s" }] },
];

export function AtomOrbit() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {rings.map((r, i) => (
        <div
          key={i}
          className="absolute flex items-center justify-center"
          style={{ height: r.size, width: r.size, transform: `rotate(${r.rotate})` }}
        >
          <div className={`absolute inset-0 rounded-full border ${r.border} ${r.cls}`}>
            {r.nodes.map((n, j) => (
              <span
                key={j}
                className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 animate-node-glow rounded-full"
                style={{
                  width: n.size,
                  height: n.size,
                  backgroundColor: n.color,
                  boxShadow: `0 0 12px ${n.color}`,
                  animationDelay: n.delay,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}