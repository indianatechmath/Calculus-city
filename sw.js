const prefix = 'calculus-city:' + self.registration.scope + ':';
const current = prefix + '1';
const files = ['./','./index.html','./style.css','./questions.js','./app.js','./city.js','./city.webmanifest','./icon.svg','./Calculus-City.zip'];
self.addEventListener('install', event => event.waitUntil(caches.open(current).then(cache => cache.addAll(files.map(file => new Request(file,{cache:'reload'}))))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== current).map(key => caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', event => {if(event.request.method === 'GET') event.respondWith(caches.open(current).then(async cache => (await cache.match(event.request)) || fetch(event.request)));});
