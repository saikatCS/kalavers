import { useEffect, useState } from "react";

const LAUNCH = new Date("2026-10-30T00:00:00+05:30").getTime();

function remaining() {
  const diff = LAUNCH - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState<ReturnType<typeof remaining> | undefined>(undefined);

  useEffect(() => {
    setTime(remaining());
    const id = setInterval(() => setTime(remaining()), 1000);
    return () => clearInterval(id);
  }, []);

  if (time === null) {
    return (
      <p className="font-display text-3xl font-light tracking-[0.2em] text-navy sm:text-4xl">
        KALAVERS IS LIVE
      </p>
    );
  }

  const cells: Array<[string, number | undefined]> = [
    ["Days", time?.days],
    ["Hours", time?.hours],
    ["Minutes", time?.minutes],
    ["Seconds", time?.seconds],
  ];

  return (
    <div>
      <p className="text-[0.65rem] uppercase tracking-[0.42em] text-muted-foreground">
        Launching 30 October 2026
      </p>
      <div className="mt-6 grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border/70">
        {cells.map(([label, value]) => (
          <div
            key={label}
            className="bg-background/80 px-2 py-5 text-center backdrop-blur-sm sm:px-6 sm:py-7"
          >
            <span
              className="block font-display text-2xl font-extralight tabular-nums text-navy sm:text-4xl"
              suppressHydrationWarning
            >
              {value === undefined ? "--" : String(value).padStart(2, "0")}
            </span>
            <span className="mt-2 block text-[0.55rem] uppercase tracking-[0.28em] text-muted-foreground sm:text-[0.6rem]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}