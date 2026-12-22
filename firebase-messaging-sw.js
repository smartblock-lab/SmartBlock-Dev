/* SmartBlock 1.4.1 – scoped FCM worker; no session or finance cache. */
'use strict';
importScripts('https://www.gstatic.com/firebasejs/12.9.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/12.9.0/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey":"AIzaSyBb_RnSY0j5PcX6-3vUeJsWYdoGWJaaaDY","authDomain":"smartblock-dev.firebaseapp.com","projectId":"smartblock-dev","storageBucket":"smartblock-dev.firebasestorage.app","messagingSenderId":"34080111107","appId":"1:34080111107:web:a5ca26987e2795cf8c6c36"});
firebase.messaging();
// Notifications contain a fixed server-provided HTTPS link. The FCM SDK handles
// background display & notificationclick; no separate showNotification call
// (would duplicate the notification). No fetch/offline cache or user data here.
