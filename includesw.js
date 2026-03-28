if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').then(function (registration) {
      // When a new service worker is found, trigger skip waiting
      registration.addEventListener('updatefound', function () {
        var newWorker = registration.installing;
        newWorker.addEventListener('statechange', function () {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // New version available — tell it to activate immediately
            newWorker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    });

    // When a new SW takes control, reload the page to get fresh content
    var refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });
  });
}

var d = new Date();
var timestamp = d.getTime();
