const CACHE_NAME = 'first-aid-v1';
const STATIC_CACHE_URLS = [
  '/',
  '/manifest.json',
  // Add other static assets as needed
];

const API_CACHE_URLS = [
  '/api/emergency-types',
  '/api/emergency-contacts',
  '/api/emergency-types/cpr/steps',
  '/api/emergency-types/bleeding/steps',
  '/api/emergency-types/burns/steps',
  '/api/emergency-types/choking/steps',
  '/api/emergency-types/fractures/steps',
  '/api/emergency-types/seizures/steps',
];

// Install event - cache static assets and API responses
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_CACHE_URLS);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache when offline, cache API responses
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle API requests
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return fetch(request)
          .then((response) => {
            // Cache successful API responses
            if (response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => {
            // Return cached response when offline
            return cache.match(request);
          });
      })
    );
    return;
  }

  // Handle static assets
  event.respondWith(
    caches.match(request).then((response) => {
      return response || fetch(request).catch(() => {
        // Return a default response for navigation requests when offline
        if (request.mode === 'navigate') {
          return caches.match('/');
        }
      });
    })
  );
});

// Background sync for when connectivity is restored
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Refresh critical data when back online
      caches.open(CACHE_NAME).then((cache) => {
        return Promise.all(
          API_CACHE_URLS.map((url) => {
            return fetch(url).then((response) => {
              if (response.ok) {
                cache.put(url, response.clone());
              }
            }).catch(() => {
              // Ignore errors during background sync
            });
          })
        );
      })
    );
  }
});

// Push notification handler for emergency alerts
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'Emergency notification',
    icon: '/favicon.ico',
    badge: '/favicon.ico',
    vibrate: [200, 100, 200],
    tag: 'emergency-notification',
    requireInteraction: true,
    actions: [
      {
        action: 'open',
        title: 'Open App',
        icon: '/favicon.ico'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('First Aid Alert', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});
