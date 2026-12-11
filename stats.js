/* Samvid visitor counter. Cloudflare Web Analytics: no cookies, no personal data. Add the token to switch it on. */
(function(){var TOKEN='';if(!TOKEN||location.hostname.indexOf('samvidstudio.com')<0)return;
var s=document.createElement('script');s.defer=true;s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token":"'+TOKEN+'"}');document.head.appendChild(s);})();
