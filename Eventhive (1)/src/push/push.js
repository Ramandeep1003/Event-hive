import api from "../api/axios";

// VAPID public key (matches backend .env VAPID_PUBLIC_KEY).
// Safe to expose publicly — only the private key must stay secret on the server.
const VAPID_PUBLIC_KEY =
  "BJFgx7QJrrgIcDAVsB9U6PbjwioFtp4m-6k587VILMAiYUlInIFdFxyvbamKSVV6UjdWZY-z9TtF7CZjsnqqUyI";

// Push keys are base64url; the browser needs them as a Uint8Array.
const urlBase64ToUint8Array = (base64String) => {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
};

// Ask permission, subscribe via the service worker, send subscription to backend.
export const subscribeToPush = async () => {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    alert("Push not supported in this browser");
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    alert("Notification permission denied");
    return;
  }

  const registration = await navigator.serviceWorker.ready;

  // Reuse an existing subscription if the user already subscribed.
  const existing = await registration.pushManager.getSubscription();
  const subscription =
    existing ||
    (await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
    }));

  // Send the subscription to the backend so it can push to this browser later.
  await api.put("/auth/subscribe", subscription);
  alert("Subscribed to notifications!");
};
