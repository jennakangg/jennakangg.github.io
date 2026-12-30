import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: {
        homepage: fileURLToPath(new URL("./index.html", import.meta.url)),
        workshop: fileURLToPath(new URL("./subsites/humanmachinevision2026/website/index.html", import.meta.url)),
        flyer: fileURLToPath(new URL("./subsites/humanmachinevision2026/hvmv_workshop_flyer.html", import.meta.url)),
      },
    },
  },
});
