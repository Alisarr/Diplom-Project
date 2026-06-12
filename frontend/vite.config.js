import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "Astra AI",
        short_name: "Astra",
        description: "AI wellness assistant",
        theme_color: "#111827",
        background_color: "#111827",
        display: "standalone",

        icons: [
          {
            src: "/AstraIcon.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ]
});