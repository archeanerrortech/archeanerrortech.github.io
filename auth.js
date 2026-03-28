(function () {
  var SESSION_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days
  var INACTIVITY_TIMEOUT = 30 * 1000; // 30 seconds

  var loggedIn = localStorage.getItem('nk_loggedIn');
  var loginTime = parseInt(localStorage.getItem('nk_loginTime'), 10);
  var now = Date.now();

  if (!loggedIn || loggedIn !== '1') {
    window.location.replace('login.html');
    return;
  }

  if (!loginTime || (now - loginTime) > SESSION_DURATION) {
    localStorage.removeItem('nk_loggedIn');
    localStorage.removeItem('nk_loginTime');
    window.location.replace('login.html?expired=1');
    return;
  }

  // Inject logout button after DOM is ready
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.createElement('button');
    btn.textContent = 'Logout';
    btn.style.cssText = [
      'position:fixed',
      'bottom:20px',
      'right:20px',
      'z-index:99999',
      'background:#f32121',
      'color:#fff',
      'border:none',
      'padding:10px 20px',
      'border-radius:6px',
      'font-size:14px',
      'font-weight:bold',
      'cursor:pointer',
      'box-shadow:0 2px 8px rgba(0,0,0,0.3)'
    ].join(';');
    btn.onclick = function () {
      localStorage.removeItem('nk_loggedIn');
      localStorage.removeItem('nk_loginTime');
      window.location.replace('login.html');
    };
    document.body.appendChild(btn);
  });

  // Auto-logout after 30 seconds of inactivity
  var inactivityTimer;
  function resetTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(function () {
      localStorage.removeItem('nk_loggedIn');
      localStorage.removeItem('nk_loginTime');
      window.location.replace('login.html?expired=1');
    }, INACTIVITY_TIMEOUT);
  }

  ['mousemove', 'mousedown', 'keypress', 'touchstart', 'scroll', 'click'].forEach(function (evt) {
    document.addEventListener(evt, resetTimer, true);
  });
  resetTimer();
})();
