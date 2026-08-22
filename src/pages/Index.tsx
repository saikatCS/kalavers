import logo from "@/assets/logo.jpeg";
import { CosmicBackground } from "@/components/kalavers/CosmicBackground";
import { AtomOrbit } from "@/components/kalavers/AtomOrbit";
import { Countdown } from "@/components/kalavers/Countdown";
import { InterestForm } from "@/components/kalavers/InterestForm";

export default function Index() {
  return (
    <div className="relative min-h-screen">
      <CosmicBackground />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <span className="font-display text-sm font-semibold tracking-[0.42em] text-navy">
          CRETOVERSE 
        </span>

        <span className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-orange" />

          <span className="hidden sm:inline">
            Coming October 30, 2026
          </span>

          <span className="sm:hidden">
            Launching soon
          </span>
        </span>
      </header>

      <main className="mx-auto max-w-6xl px-6 sm:px-10">
        <section className="grid items-center gap-12 pb-8 pt-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-16">

          <div className="animate-reveal">
            <p className="text-[0.62rem] uppercase tracking-[0.42em] text-violet">
              Cretoverse • Launching soon
            </p>

            <h1 className="mt-6 font-grotesk text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.035em] text-navy sm:text-[3.4rem] lg:text-[4.2rem]">
              WE&apos;RE BUILDING
              <br />
              <span className="font-bold">
                YOUR CREATIVE UNIVERSE.
              </span>
            </h1>

            <p className="mt-7 max-w-md font-grotesk text-sm font-normal leading-[1.75] tracking-[0.012em] text-muted-foreground sm:text-base">
              A new space for creators, professionals and innovators to
              create, inspire and connect.
            </p>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden py-8">

            <div
              aria-hidden
              className="absolute h-[75%] w-[75%] animate-float rounded-full"
              style={{
                background: "var(--glow-purple)",
              }}
            />

            <AtomOrbit />

            {/* Kalavers Logo */}
            <img
              src={logo}
              alt="Kalavers — create, inspire, connect"
              width={720}
              height={720}
              className="relative w-[78%] max-w-md animate-float select-none mix-blend-multiply sm:w-[70%]"
            />

          </div>
        </section>

        <section className="grid gap-12 border-t border-border/70 py-14 lg:grid-cols-2 lg:gap-10">

          <div className="animate-reveal">
            <h2 className="font-display text-2xl font-extralight leading-tight tracking-[0.16em] text-navy sm:text-3xl">
              CREATE.
              <br />
              INSPIRE.
              <br />
              <span className="text-violet">
                CONNECT.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your work deserves a world of its own. The next generation of
              professional creativity is almost here.
            </p>
          </div>

          <div className="self-center">
            <Countdown />
          </div>

        </section>

        <section className="border-t border-border/70 py-14">

          <div className="max-w-3xl">

            <h2 className="font-display text-xl font-light tracking-[0.22em] text-navy sm:text-2xl">
              WANT TO KNOW MORE?
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              Be the first to know when Cretoverse launches.
            </p>

            <div className="mt-9">
              <InterestForm />
            </div>

          </div>

        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-border/70 px-6 py-8 text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-10">

        <span>
          Cretoverse © 2026
        </span>
      <div className="flex flex-col items-center gap-1 test-center">
        <span>
          Create • Inspire • Connect
        </span>
        <span className="text-[0.5rem] tracking-[0.2em] opacity-80">
          Designed & Developed by Webinnovex360 
        </span>
        </div>
        <span>
          Launching 30 October 2026
        </span>

      </footer>
    </div>
  );
}
