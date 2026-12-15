import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// "build" rather than Vite's "dist", so the existing Vercel project settings keep working.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
});
