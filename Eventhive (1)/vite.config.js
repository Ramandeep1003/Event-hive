import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // injectManifest lets us ship our OWN service worker (src/sw.js)
      // so we can add push + notificationclick handlers. Workbox just
      // injects the precache list into it at build time.
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.js",
      registerType: "autoUpdate",
      // Manifest = the metadata that makes the app installable.
      manifest: {
        name: "Event Hive",
        short_name: "EventHive",
        description: "Event & Venue Management PWA",
        theme_color: "#1f2937",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      // Allow the dev server to register the SW so push works in `npm run dev`.
      devOptions: { enabled: true, type: "module" },
    }),
  ],
});
