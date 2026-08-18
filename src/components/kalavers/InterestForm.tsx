import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
});

export function InterestForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setState("sending");
    try {
      const data = inquirySchema.parse({
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
      });
      const { error: insertError } = await supabase.from("inquiries").insert({
        name: data.name,
        email: data.email,
      });
      if (insertError) throw insertError;
      setState("done");
    } catch {
      setState("idle");
      setError("Please check your name and email, then try again.");
    }
  }

  return (
    <div className="group relative rounded-3xl p-[2px]">
      {/* Softened & Tamed Neon Glow (Slightly Reduced Intensity) */}
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-700 to-indigo-600 opacity-40 blur-md transition duration-1000 group-hover:opacity-60 group-hover:duration-200 animate-pulse" />
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/80 via-blue-600/80 to-indigo-600/80 p-[1.5px]" />

      {/* Main Glass Container */}
      <div className="glass-blue relative overflow-hidden rounded-3xl bg-background/80 p-6 backdrop-blur-xl sm:p-9">
        <div aria-hidden className="glass-blue-glow" />
        
        {/* Softened Radial Light */}
        <div 
          aria-hidden 
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-blue-600/10 blur-3xl" 
        />

        {state === "done" ? (
          <p className="relative font-display text-base font-light leading-relaxed text-navy sm:text-lg">
            You&apos;re on the list. See you inside Kalavers. <span className="text-orange">✦</span>
          </p>
        ) : (
          <form onSubmit={onSubmit} className="relative w-full">
            <div className="grid gap-5 md:grid-cols-[1fr_1fr_auto] md:items-end md:gap-4">
              <Field
                name="name"
                label="Full name"
                placeholder="Enter your name"
                type="text"
                autoComplete="name"
                required
              />
              <Field
                name="email"
                label="Gmail / Email"
                placeholder="Enter your Gmail"
                type="email"
                autoComplete="email"
                required
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className="btn-subscribe mt-1 min-h-11 rounded-full px-8 text-xs font-medium uppercase tracking-[0.28em] shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-shadow duration-300 hover:shadow-[0_0_18px_rgba(59,130,246,0.6)] disabled:opacity-60 md:mt-0"
              >
                {state === "sending" ? "Sending" : "Subscribe"}
              </button>
            </div>
            <p className="mt-5 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Press Enter to Subscribe
            </p>
            {error ? (
              <p role="alert" className="mt-2 text-xs text-destructive">
                {error}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  placeholder,
  type,
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  placeholder: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="text-left">
      <label
        htmlFor={name}
        className="block text-[0.65rem] font-bold uppercase tracking-[0.28em] text-blue-900 dark:text-blue-400"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={255}
        className="mt-2 min-h-11 w-full rounded-xl border border-blue-500/30 bg-background/50 px-4 text-sm text-navy outline-none transition-all duration-300 placeholder:text-muted-foreground/70 focus:border-blue-500 focus:shadow-[0_0_8px_rgba(59,130,246,0.3)]"
      />
    </div>
  );
}