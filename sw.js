/* DNT Paciente — service worker só para notificações.
   Sem cache: a página sempre vem da rede, nada de versão velha presa. */
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || "./#avisos";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ("focus" in c) { c.postMessage({ type: "open-avisos" }); return c.focus(); }
      }
      return self.clients.openWindow(target);
    })
  );
});
