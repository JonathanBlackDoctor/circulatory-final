const CACHE_NAME = 'study-tracker-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './audio.js',
  './manifest.json',
  './icon-512.png'
];

// 서비스 워커 설치 및 리소스 캐싱
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// 활성화 및 이전 캐시 정리
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 오프라인 지원을 위한 Stale-While-Revalidate 패치 전략
self.addEventListener('fetch', (e) => {
  // 외부 API 호출(KVDB, Supabase) 등은 캐싱하지 않음
  if (e.request.url.includes('kvdb.io') || e.request.url.includes('supabase.co')) {
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        // 캐시 항목이 있다면 즉시 반환하고, 백그라운드에서 신버전 업데이트
        fetch(e.request).then((networkResponse) => {
          if (networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, networkResponse));
          }
        }).catch(() => { /* 네트워크 장애 시 침묵 */ });
        return cachedResponse;
      }
      return fetch(e.request);
    })
  );
});
