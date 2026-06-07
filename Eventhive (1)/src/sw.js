// Custom service worker (injectManifest strategy).
// Workbox injects the precache manifest at build time into self.__WB_MANIFEST.
import { precacheAndRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { NetworkFirst } from "workbox-strategies";

// Precache the built app shell so it works offline.
precacheAndRoute(self.__WB_MANIFEST);

// Runtime cache for the events API: try network, fall back to cache when offline.
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/events"),
  new NetworkFirst({ cacheName: "events-api" })
);

// Show a notification when a push arrives from the backend.
self.addEventListener("push", (event) => {
  // Backend sends JSON like { title, body }.
  const data = event.data ? event.data.json() : { title: "EventHive", body: "" };
  event.waitUntil(
    self.registration.showNotification(data.title || "EventHive", {
      body: data.body || "",
      icon: "/pwa-192x192.png",
      badge: "/pwa-192x192.png",
    })
  );
});

// Focus/open the app when a notification is clicked.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clients) => {
      // Focus an existing tab if one is open, otherwise open a new one.
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("/");
    })
  );
});
