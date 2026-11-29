/* Pengganti service worker portal lama di pid.klikajar.com.
   Menghapus salinan (cache) portal lama di HP/laptop pengunjung lalu berhenti,
   sehingga mereka langsung mendapat halaman pengalih ke https://yukmain.id */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const kunci = await caches.keys();
    await Promise.all(kunci.map(k => caches.delete(k)));
    await self.registration.unregister();
    const jendela = await self.clients.matchAll({ type: 'window' });
    jendela.forEach(c => c.navigate(c.url));
  })());
});
