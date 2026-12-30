self.addEventListener('push', (event) => {
  event.waitUntil(
    self.registration.showNotification('GEOEASY', {
      body: 'Mở Lớp của em để xem cập nhật mới.',
      tag: 'geoeasy-class',
      icon: '/assets/geoeasy/geoeasy-logo.png',
    }),
  );
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow('/lop-cua-em'));
});
