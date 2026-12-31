// يولّد dist/sw.js عند البناء بقائمة كل ملفات الموقع، ليعمل كاملًا دون إنترنت
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

export default function offline() {
  let out;
  return {
    name: 'offline-sw',
    apply: 'build',
    configResolved(c) { out = join(c.root, c.build.outDir); },
    closeBundle() {
      // ملفات woff القديمة لا يحتاجها أي متصفح يدعم Service Worker
      const files = walk(out).filter((f) => !f.endsWith('sw.js') && !f.endsWith('.woff'));
      const hash = createHash('sha256');
      files.sort().forEach((f) => hash.update(relative(out, f)).update(readFileSync(f)));
      const list = files.map((f) => '/' + relative(out, f).split('\\').join('/'));
      writeFileSync(join(out, 'sw.js'), `const CACHE = 'english10-${hash.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify(list)};
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('english10-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? '/index.html' : url.pathname;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreVary: true })).then((hit) => hit || fetch(e.request)));
});
`);
    },
  };
}
