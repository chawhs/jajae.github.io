// 빠른 열기 (ERP_FAST_OPEN_20261209) : 이 앱의 바깥 틀(index.html · 아이콘)을 휴대폰에 저장 → 인터넷이 없어도 · 느려도 바로 열림 · 뒤에서 새 것으로 바꿔 둠
var SC = 'jj-shell-v2';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(SC).then(function (c) { return c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png', './apple-touch-icon.png']).catch(function () {}); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (K) { return Promise.all(K.filter(function (k) { return /^jj-shell-/.test(k) && k !== SC; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || /__badge/.test(u.pathname) || /firebase-messaging-sw\.js$/.test(u.pathname)) return;
  if (r.mode === 'navigate') {   // 화면 틀은 늘 새 것 먼저 (인터넷이 없을 때만 저장본) · 깃허브에서 바꾸면 바로 반영 (ERP_SW_NETFIRST_20261209)
    e.respondWith(fetch(r).then(function (res) { if (res && res.ok) { var cp = res.clone(); caches.open(SC).then(function (c) { c.put('./index.html', cp); }); } return res; })
      .catch(function () { return caches.open(SC).then(function (c) { return c.match('./index.html'); }); }));
    return;
  }
  var key = r;
  e.respondWith(caches.open(SC).then(function (c) {
    return c.match(key, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(r).then(function (res) { if (res && res.ok) c.put(key, res.clone()); return res; }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
// 푸시 알림 받기 (ERP_PUSH_20261129) : 앱이 닫혀 있어도 알림 표시 · 누르면 앱 열기
// 앱 아이콘 숫자 (ERP_BADGE_20261129) : 알림이 올 때마다 +1 · 앱을 열면 0
var BK = 'jj-badge', BU = './__badge';
function bGet() { return caches.open(BK).then(function (c) { return c.match(BU); }).then(function (r) { return r ? r.text() : '0'; }).then(function (t) { return Number(t) || 0; }).catch(function () { return 0; }); }
function bSet(n) { return caches.open(BK).then(function (c) { return c.put(BU, new Response(String(n))); }).then(function () { var N = self.navigator; if (!N || !N.setAppBadge) return; return n > 0 ? N.setAppBadge(n) : N.clearAppBadge(); }).catch(function () {}); }
self.addEventListener('push', function (e) { e.waitUntil(bGet().then(function (n) { return bSet(n + 1); })); });
self.addEventListener('message', function (e) { if (e.data && e.data.jj === 'badge0') e.waitUntil(bSet(0)); });
// 알림 도구를 못 받아도(인터넷 끊김 등) 화면 저장은 되게 (ERP_FAST_OPEN_20261209)
try {
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyB6uDgF0__V5tlB77xhCwSIimH33h7UYBE",authDomain:"jajae-alarm.firebaseapp.com",projectId:"jajae-alarm",storageBucket:"jajae-alarm.firebasestorage.app",messagingSenderId:"1068704481332",appId:"1:1068704481332:web:3bb58126fe53416efc0a61"});
var messaging = firebase.messaging();
} catch (e) {}
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && (e.notification.data.FCM_MSG && e.notification.data.FCM_MSG.notification && e.notification.data.FCM_MSG.notification.click_action)) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) { for (var i = 0; i < L.length; i++) { if ('focus' in L[i]) return L[i].focus(); } return clients.openWindow('./'); }));
});
