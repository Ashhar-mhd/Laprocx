// Laprocx service worker: lets the site install like an app and shows an offline page.
// Pages always come from the network first, so customers never see old content.
var CACHE='laprocx-v3';
var OFFLINE='/offline/';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll([OFFLINE,'/assets/site.css','/assets/app-icon-192.png'])}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}))}));
  self.clients.claim();
});
self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate'){
    // offline: serve cached style/icon even when the URL carries a ?v= version
    if(e.request.url.indexOf('/assets/')>-1)e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request,{ignoreSearch:true})}));
    return;
  }
  e.respondWith(fetch(e.request).catch(function(){return caches.match(OFFLINE)}));
});
