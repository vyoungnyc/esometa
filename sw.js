// Keeps skill and food icons in the visitor's browser for good, as GitHub Pages has them checked again every 10 minutes.
// Everything else loads as usual. An icon never changes under its name; if one ever does, give the cache a new name.
const NAME = "icons-2";
addEventListener("activate", e => e.waitUntil(Promise.all([clients.claim(), caches.keys().then(names => Promise.all(names.filter(n => n != NAME).map(n => caches.delete(n))))])));
addEventListener("fetch", e => {
  if (!e.request.url.startsWith(new URL("reports/icons/", registration.scope).href)) return;
  e.respondWith(caches.open(NAME).then(async kept => {
    const found = await kept.match(e.request);
    if (found) return found;
    const fresh = await fetch(e.request);
    if (fresh.ok) e.waitUntil(kept.put(e.request, fresh.clone()).catch(() => {}));  // no room left: just show it
    return fresh;
  }));
});
