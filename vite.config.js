// Vite configuration for WeekBite.
// If you deploy to GitHub Pages under a repository path (like /weekbite/),
// update `base` below to '/your-repo-name/' before running `npm run build`.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/weekbite/",
});
