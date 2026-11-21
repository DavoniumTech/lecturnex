const CACHE_NAME = "lecturnex-shell-v6";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/lecturnex-mark.svg",
  "./icons/lecturnex-icon-192.png",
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

    await self.skipWaiting();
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
      // Serve immediately, then refresh the cached copy for the next visit.
      event.waitUntil(fetch(request).then((response) => {
        if (response.ok && response.type === "basic") {
          return cache.put(request, response.clone());
        }
      }).catch(() => undefined));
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
