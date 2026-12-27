// The game moved to /lockduel/. Remove the offline copy this address used to keep.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vaultbreak-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
