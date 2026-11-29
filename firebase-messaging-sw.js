// 푸시 알림 받기 (ERP_PUSH_20261129) : 앱이 닫혀 있어도 알림 표시 · 누르면 앱 열기
// 앱 아이콘 숫자 (ERP_BADGE_20261129) : 알림이 올 때마다 +1 · 앱을 열면 0
var BK = 'jj-badge', BU = './__badge';
function bGet() { return caches.open(BK).then(function (c) { return c.match(BU); }).then(function (r) { return r ? r.text() : '0'; }).then(function (t) { return Number(t) || 0; }).catch(function () { return 0; }); }
function bSet(n) { return caches.open(BK).then(function (c) { return c.put(BU, new Response(String(n))); }).then(function () { var N = self.navigator; if (!N || !N.setAppBadge) return; return n > 0 ? N.setAppBadge(n) : N.clearAppBadge(); }).catch(function () {}); }
self.addEventListener('push', function (e) { e.waitUntil(bGet().then(function (n) { return bSet(n + 1); })); });
self.addEventListener('message', function (e) { if (e.data && e.data.jj === 'badge0') e.waitUntil(bSet(0)); });
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyB6uDgF0__V5tlB77xhCwSIimH33h7UYBE",authDomain:"jajae-alarm.firebaseapp.com",projectId:"jajae-alarm",storageBucket:"jajae-alarm.firebasestorage.app",messagingSenderId:"1068704481332",appId:"1:1068704481332:web:3bb58126fe53416efc0a61"});
var messaging = firebase.messaging();
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && (e.notification.data.FCM_MSG && e.notification.data.FCM_MSG.notification && e.notification.data.FCM_MSG.notification.click_action)) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) { for (var i = 0; i < L.length; i++) { if ('focus' in L[i]) return L[i].focus(); } return clients.openWindow('./'); }));
});
