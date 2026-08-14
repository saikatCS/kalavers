import { useEffect, useMemo, useState } from "react";
import {
  adminLogin,
  adminLogout,
  adminStatus,
  listInquiries,
  setInquiryStatus,
  type Inquiry,
} from "@/lib/admin-api";

export default function Kalaveres() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Kalavers Admin";

    const robotsMeta = document.createElement("meta");
    robotsMeta.name = "robots";
    robotsMeta.content = "noindex, nofollow";
    document.head.appendChild(robotsMeta);

    return () => {
      document.title = previousTitle;
      robotsMeta.remove();
    };
  }, []);

  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    adminStatus()
      .then((r) => setAuthed(r.authed))
      .catch(() => setAuthed(false));
  }, []);

  if (authed === null) {
    return (
      <Shell>
        <p className="text-sm text-muted-foreground">Loading…</p>
      </Shell>
    );
  }

  return authed ? (
    <Dashboard onSignOut={() => setAuthed(false)} />
  ) : (
    <Login onSuccess={() => setAuthed(true)} />
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-5xl">{children}</div>
    </div>
  );
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const res = await adminLogin(
        String(form.get("username") ?? ""),
        String(form.get("password") ?? ""),
      );
      if (res.ok) onSuccess();
      else setError("Incorrect username or password.");
    } catch {
      setError("Sign in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell>
      <div className="mx-auto mt-16 max-w-sm">
        <p className="text-[0.6rem] uppercase tracking-[0.4em] text-violet">Kalavers</p>
        <h1 className="mt-4 font-display text-2xl font-light tracking-[0.16em] text-navy">
          ADMIN ACCESS
        </h1>
        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <div>
            <label
              htmlFor="username"
              className="block text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              required
              className="mt-2 min-h-11 w-full border-b border-border bg-transparent pb-2 text-sm text-navy outline-none focus:border-violet"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-2 min-h-11 w-full border-b border-border bg-transparent pb-2 text-sm text-navy outline-none focus:border-violet"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="min-h-11 w-full rounded-full bg-navy text-xs uppercase tracking-[0.28em] text-primary-foreground transition-colors duration-500 hover:bg-violet disabled:opacity-60"
          >
            {busy ? "Signing in" : "Sign in"}
          </button>
          {error ? (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          ) : null}
        </form>
      </div>
    </Shell>
  );
}

function csvEscape(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "New" | "Viewed">("All");

  useEffect(() => {
    let active = true;
    const refresh = () =>
      listInquiries()
        .then((data) => {
          if (active) setRows(data);
        })
        .catch(() => undefined);
    refresh();
    const id = setInterval(refresh, 8000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesFilter = filter === "All" || r.status === filter;
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [rows, query, filter]);

  async function markViewed(id: string) {
    await setInquiryStatus(id, "Viewed");
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Viewed" } : r)));
  }

  function exportCsv() {
    const header = ["Name", "Gmail", "Date", "Status"];
    const lines = [
      header.join(","),
      ...visible.map((r) =>
        [
          csvEscape(r.name),
          csvEscape(r.email),
          csvEscape(
            new Date(r.created_at).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
          ),
          csvEscape(r.status),
        ].join(","),
      ),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kalavers-enquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Shell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-xl font-light tracking-[0.18em] text-navy">
          Enquiries
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={exportCsv}
            className="min-h-10 rounded-full border border-border px-5 text-[0.65rem] uppercase tracking-[0.24em] text-navy transition-colors hover:border-violet"
          >
            Export CSV
          </button>
          <button
            onClick={async () => {
              await adminLogout();
              onSignOut();
            }}
            className="min-h-10 rounded-full px-4 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground hover:text-navy"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <label htmlFor="search" className="sr-only">
          Search inquiries
        </label>
        <input
          id="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or Gmail"
          className="min-h-10 flex-1 rounded-full border border-border bg-transparent px-5 text-sm text-navy outline-none focus:border-violet"
        />
        <div className="flex gap-1">
          {(["All", "New", "Viewed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`min-h-10 rounded-full px-4 text-[0.65rem] uppercase tracking-[0.22em] transition-colors ${
                filter === f ? "bg-navy text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead>
            <tr className="text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
              <th className="px-4 py-3 font-normal">Name</th>
              <th className="px-4 py-3 font-normal">Gmail</th>
              <th className="px-4 py-3 font-normal">Date</th>
              <th className="px-4 py-3 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.id} className="border-t border-border/70 text-navy">
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {new Date(r.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-4 py-3">
                  {r.status === "New" ? (
                    <button
                      onClick={() => markViewed(r.id)}
                      className="rounded-full border border-orange/50 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-orange"
                    >
                      New — mark viewed
                    </button>
                  ) : (
                    <span className="text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                      Viewed
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {visible.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">
                  No inquiries yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}
