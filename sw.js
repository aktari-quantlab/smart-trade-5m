const CACHE_NAME = "t5-pwa-shell-v5";
const SHELL_ASSETS = [
  "/smart-trade-5m/",
  "/smart-trade-5m/index.html",
  "/smart-trade-5m/lang.js",
  "/smart-trade-5m/manifest.json",
  "/smart-trade-5m/icon-192.png",
  "/smart-trade-5m/icon-512.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req, { cache: "no-store" })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});

self.addEventListener("push", (event) => {
  let data = { title: "5-Market AI Assistant", body: "🔔 New trading alert received." };
  try {
    if (event.data) data = event.data.json();
  } catch (e) {
    try { data.body = event.data.text(); } catch (e2) {}
  }
  event.waitUntil(
    self.registration.showNotification(data.title || "5-Market AI Assistant", {
      body: data.body || "",
      icon: "/smart-trade-5m/icon-192.png",
      badge: "/smart-trade-5m/icon-192.png",
      vibrate: new Array(600, 200, 600, 200, 900),
      requireInteraction: true,
      tag: "t5-push-" + Date.now(),
      renotify: true
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (client.url.includes("/smart-trade-5m") && "focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/smart-trade-5m/index.html");
    })
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SCHEDULE_WAKE_TEST") {
    const delayMs = Number(event.data.delay || 10000);
    setTimeout(() => {
      self.registration.showNotification("🚨 5-Market Assistant Wake Test", {
        body: "✅ Your phone woke up from deep sleep successfully!",
        icon: "/smart-trade-5m/icon-192.png",
        vibrate: new Array(600, 200, 600, 200, 900),
        requireInteraction: true,
        tag: "t5-wake-test-" + Date.now()
      });
    }, delayMs);
  }
});
