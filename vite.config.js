import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pages } from "./src/routes.js";

// GitHub Pages only serves files that exist, so opening or refreshing
// /about or /card directly would show a 404. Give every page its own file.
const pageFiles = () => ({
  name: "page-files",
  apply: "build",
  closeBundle() {
    const html = readFileSync("dist/index.html", "utf8");
    for (const [path, title] of Object.entries(pages)) {
      if (path === "/") continue;
      mkdirSync(`dist${path}`, { recursive: true });
      writeFileSync(
        `dist${path}/index.html`,
        html.replace(/<title>.*<\/title>/, `<title>${title}</title>`)
      );
    }
    copyFileSync("dist/index.html", "dist/404.html");
  },
});

export default defineConfig({
  plugins: [react(), pageFiles()],
  base: "/",
});
