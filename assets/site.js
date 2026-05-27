/** Base path for Vercel (/) and GitHub Pages (/playbook-topping) */
(function () {
  const isGitHubPages = location.hostname.endsWith('github.io');
  const repo = 'playbook-topping';
  const parts = location.pathname.split('/').filter(Boolean);

  window.SITE_BASE =
    isGitHubPages && parts[0] === repo ? '/' + repo : '';

  window.docHref = function (path) {
    const p = path.startsWith('/') ? path.slice(1) : path;
    if (isGitHubPages) return window.SITE_BASE + '/' + p;
    return window.SITE_BASE + '/' + p.replace(/\.html$/, '');
  };

  window.homeHref = function () {
    return window.SITE_BASE + '/' || 'index.html';
  };

  function fixHqBar() {
    document.querySelectorAll('link[href="/assets/hq-back.css"]').forEach(function (el) {
      el.href = window.SITE_BASE + '/assets/hq-back.css';
    });
    document.querySelectorAll('.hq-back-bar a[href="/"]').forEach(function (el) {
      el.href = window.homeHref();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fixHqBar);
  } else {
    fixHqBar();
  }
})();
