self.addEventListener('install', e => self.skipWaiting());

self.addEventListener('activate', e =>
  e.waitUntil(clients.claim())
);

self.addEventListener('message', async e => {

  if (e.data && e.data.type === 'SHOW_NOTIFICATION') {

    await self.registration.showNotification('سلة', {

      body: e.data.body,

      icon: '/icon-192.png',

      badge: '/icon-192.png',

      vibrate: [200, 100, 200],

      
      renotify: false,

      silent: true,

      requireInteraction: false,

      data: {
        url: '/'
      }

    });

  }

});

self.addEventListener('notificationclick', e => {

  e.notification.close();

  e.waitUntil(

    clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then(cs => {

      for (const client of cs) {

        if ('focus' in client)
          return client.focus();

      }

      if (clients.openWindow)
        return clients.openWindow('/');

    })

  );

});