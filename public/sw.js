// Firebase Messaging shares this existing service worker with the offline app.
// A CDN failure must never prevent the offline shell from installing.
let lecturenexFirebaseMessaging = null;
try {
  importScripts(
    "https://www.gstatic.com/firebasejs/13.5.0/firebase-app-compat.js",
    "https://www.gstatic.com/firebasejs/13.5.0/firebase-messaging-compat.js"
  );
  firebase.initializeApp({
    apiKey: "AIzaSyBIgyw6natSbuhUtDkSYITNYUuRq90mpbc",
    authDomain: "lecturenex.firebaseapp.com",
    projectId: "lecturenex",
    storageBucket: "lecturenex.firebasestorage.app",
    messagingSenderId: "36204092916",
    appId: "1:36204092916:web:fa2cdd3643993515082da1",
    measurementId: "G-ENELXB0E5F"
  });
  lecturenexFirebaseMessaging = firebase.messaging();
  lecturenexFirebaseMessaging.onBackgroundMessage((payload) => {
    if (payload.notification) return; // FCM displays notification payloads automatically.
    const title = payload.data?.title || "LECTURENEX";
    const options = {
      body: payload.data?.body || "You have a new notification.",
      icon: new URL("./icons/lecturenex-icon-192.png", self.registration.scope).href,
      data: { url: payload.data?.url || self.registration.scope }
    };
    return self.registration.showNotification(title, options);
  });
} catch (error) {
  console.warn("LECTURENEX Firebase Messaging could not initialise; offline support remains available.", error);
}

const CACHE_NAME = "lecturnex-shell-v20";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/lecturnex-mark.svg",
  "./icons/lecturnex-icon-192.png",
  "./icons/lecturnex-icon-512.png",
  "./icons/lecturnex-192.png"
];

function scopedUrl(path) {
  return new URL(path, self.registration.scope);
}

async function cacheBuiltAssets(cache, html) {
  const paths = new Set();
  const patterns = [
    /(?:src|href)=["']([^"']+\.(?:m?js|css)(?:\?[^"']*)?)["']/gi,
    /(?:src|href)=["']([^"']+\/assets\/[^"']+)["']/gi
  ];

  for (const pattern of patterns) {
    for (const match of html.matchAll(pattern)) {
      try {
        const asset = new URL(match[1], self.registration.scope);
        if (asset.origin === self.location.origin &&
            asset.pathname.startsWith(new URL(self.registration.scope).pathname)) {
          paths.add(asset.href);
        }
      } catch {
        // Ignore malformed or external asset references.
      }
    }
  }

  await Promise.allSettled([...paths].map(async (url) => {
    const response = await fetch(url, { cache: "reload" });
    if (response.ok && response.type === "basic") {
      await cache.put(url, response);
    }
  }));
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const shellUrls = SHELL_FILES.map(scopedUrl);
    await cache.addAll(shellUrls);

    // Cache the actual versioned Vite entry point and stylesheet on first install.
    const indexUrl = scopedUrl("./index.html");
    const response = await fetch(indexUrl, { cache: "reload" });
    if (response.ok) {
      const html = await response.clone().text();
      await cache.put(indexUrl, response);
      await cacheBuiltAssets(cache, html);
    }

  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((name) => name.startsWith("lecturnex-shell-") && name !== CACHE_NAME)
        .map((name) => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Never cache authentication, database, AI or third-party API traffic.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (/\/(?:rest|auth|functions)\//.test(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(scopedUrl("./index.html"), fresh.clone());
        }
        return fresh;
      } catch {
        const cached = await caches.match(scopedUrl("./index.html"));
        return cached || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) {
      // Versioned Vite assets are immutable; the next app release has new hashed URLs.
      return cached;
    }

    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return Response.error();
    }
  })());
});


self.addEventListener("notificationclick", (event) => {
  if (!event.notification.data?.lecturenexForeground) return;
  event.notification.close();
  const destination = event.notification.data?.url || self.registration.scope;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        await client.focus();
        if ("navigate" in client && client.url !== destination) await client.navigate(destination);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(destination);
  })());
});

// Activate an update only after the lecturer explicitly chooses "Update now".
self.addEventListener("message", (event) => {
  if (event.data?.type === "LECTURENEX_SKIP_WAITING") self.skipWaiting();
});
