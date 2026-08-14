const particles = [
  { top: "12%", left: "8%", size: 3, delay: "0s", color: "var(--violet)" },
  { top: "22%", left: "78%", size: 2, delay: "1.4s", color: "var(--orange)" },
  { top: "38%", left: "22%", size: 2, delay: "2.6s", color: "var(--purple)" },
  { top: "58%", left: "88%", size: 3, delay: "0.8s", color: "var(--violet)" },
  { top: "68%", left: "14%", size: 2, delay: "3.4s", color: "var(--orange)" },
  { top: "80%", left: "62%", size: 2, delay: "2s", color: "var(--purple)" },
  { top: "48%", left: "52%", size: 2, delay: "4.2s", color: "var(--violet)" },
  { top: "30%", left: "44%", size: 1, delay: "1s", color: "var(--navy)" },
  { top: "88%", left: "34%", size: 1, delay: "5s", color: "var(--violet)" },
  { top: "8%", left: "56%", size: 1, delay: "3s", color: "var(--orange)" },
  { top: "16%", left: "34%", size: 2, delay: "2.2s", color: "var(--purple)" },
  { top: "44%", left: "70%", size: 1, delay: "4.8s", color: "var(--violet)" },
  { top: "74%", left: "80%", size: 1, delay: "1.8s", color: "var(--purple)" },
  { top: "62%", left: "38%", size: 1, delay: "5.6s", color: "var(--violet)" },
];

export function CosmicBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, color-mix(in oklab, oklch(0.5 0.18 268) 12%, transparent), transparent 65%), radial-gradient(80% 60% at 100% 100%, color-mix(in oklab, var(--violet) 9%, transparent), transparent 70%)",
        }}
      />
      <div
        className="absolute left-[10vw] top-[25vh] h-[60vh] w-[60vh] animate-aurora"
        style={{ background: "var(--glow-blue)" }}
      />
      <div
        className="absolute right-[5vw] top-[5vh] h-[50vh] w-[50vh] animate-aurora"
        style={{ background: "var(--glow-violet)", animationDelay: "6s" }}
      />
      <div
        className="absolute -top-[20vh] left-[-10vw] h-[70vh] w-[70vh] animate-float"
        style={{ background: "var(--glow-purple)" }}
      />
      <div
        className="absolute bottom-[-25vh] right-[-15vw] h-[65vh] w-[65vh] animate-float"
        style={{ background: "var(--glow-orange)", animationDelay: "3s" }}
      />
      <div className="absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-violet/10" />
      <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 animate-orbit-reverse rounded-full border border-navy/[0.06]" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute animate-drift rounded-full"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}