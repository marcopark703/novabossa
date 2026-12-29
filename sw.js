/* NOvaBOssA — root PWA service worker
   - HTML/문서(네비게이션): 네트워크 우선 → 항상 최신 페이지를 받고, 오프라인일 때만 캐시 폴백
   - 아이콘·매니페스트 등 정적 자산: 캐시 우선 + 백그라운드 갱신
   - 동일 출처 GET만 처리 (분석 스크립트·외부 CDN은 그대로 통과)
   - /stone/ 은 자체 서비스워커(stone/sw.js, scope /stone/)가 관리하므로 건드리지 않는다 */
const CACHE = 'novabossa-pwa-v1';
const STATIC = ['/icons/', '/manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll([
        './icons/icon-192.png',
        './icons/icon-512.png',
        './icons/apple-touch-icon.png',
        './icons/favicon-64.png',
        './manifest.webmanifest'
      ]))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      // 이 서비스워커가 만든 캐시만 정리 (STONE 등 다른 앱의 캐시는 남겨 둔다)
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE && k.indexOf('novabossa-') === 0).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isStatic(pathname) {
  return STATIC.some(p => pathname.indexOf(p) === 0 || pathname === p);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  // STONE 앱은 자체 서비스워커가 있으므로 관여하지 않는다
  if (url.pathname === '/stone' || url.pathname.indexOf('/stone/') === 0) return;

  // 문서/HTML 네비게이션: 네트워크 우선
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then(hit => hit || caches.match('./index.html'))
          .then(hit => hit || Response.error())
      )
    );
    return;
  }

  // 아이콘·매니페스트 등 정적 자산: 캐시 우선 + 백그라운드 갱신
  if (isStatic(url.pathname)) {
    e.respondWith(
      caches.match(req).then(cached => {
        const fresh = fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => cached || Response.error());
        return cached || fresh;
      })
    );
  }
  // 그 밖의 요청(이미지·CSS 등)은 브라우저 기본 처리
});
