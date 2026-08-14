import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Plain React + Vite config (migrated off TanStack Start/SSR).
// Static SPA build — routing is handled client-side by React Router,
// and the /kalaveres admin API is served by Vercel serverless functions
// under /api (see api/admin/*).
export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  build: {
    outDir: "dist",
  },
});
