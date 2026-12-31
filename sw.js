/* Go and Do: shows reminders on your phone or computer. It does not save pages or track anything. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { d = {}; }
  e.waitUntil(self.registration.showNotification(String(d.t || 'Go & Do').slice(0, 80), { body: String(d.b || 'Open the game.').slice(0, 160), icon: 'assets/icon.png', badge: 'assets/icon.png', tag: String(d.g || 'goanddo').slice(0, 40), renotify: true }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./?play=1');
  }));
});
