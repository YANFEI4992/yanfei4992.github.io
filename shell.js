/* 小站的左侧栏与主题切换，所有页面共用这一份 */
(function () {
  var ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.2" fill="currentColor" stroke="none"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h5l2 2.5h8A1.5 1.5 0 0 1 21 10v7.5A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5Z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M9 20.5h6M12 17v3.5"/></svg>',
    check: '<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.35 4.7-4.58 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    rss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 19h.01"/><path d="M5 13a6 6 0 0 1 6 6"/><path d="M5 7a12 12 0 0 1 12 12"/></svg>'
  };

  var items = [
    { id: 'home', label: '首页', href: 'index.html', icon: 'home' },
    { id: 'posts', label: '文章', href: 'posts.html', icon: 'list' },
    { id: 'cats', label: '分类', href: 'categories.html', icon: 'folder' },
    { id: 'about', label: '关于', href: 'about.html', icon: 'info' }
  ];

  var page = document.body.getAttribute('data-page') || 'home';
  var root = document.body.getAttribute('data-root') || '';

  var nav = items.map(function (it) {
    var on = it.id === page ? ' on' : '';
    return '<a class="nav-item' + on + '" href="' + root + it.href + '">' +
      ICON[it.icon] + '<span>' + it.label + '</span></a>';
  }).join('');

  var side = document.createElement('aside');
  side.className = 'side';
  side.innerHTML =
    '<img class="avatar" src="' + root + 'assets/avatar.jpg" alt="头像">' +
    '<h1 class="site-name">张鑫雨的树洞</h1>' +
    '<div class="site-tagline">Learning, Slowly.</div>' +
    '<nav class="nav-list">' + nav + '</nav>' +
    '<div class="side-bottom">' +
      '<div class="theme-wrap">' +
        '<button class="round-btn" id="theme-btn" title="主题">' + ICON.moon + '</button>' +
        '<div class="theme-menu" id="theme-menu">' +
          '<button data-mode="light">' + ICON.sun + '<span>浅色</span>' + ICON.check + '</button>' +
          '<button data-mode="dark">' + ICON.moon + '<span>深色</span>' + ICON.check + '</button>' +
          '<button data-mode="auto">' + ICON.monitor + '<span>跟随系统</span>' + ICON.check + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="icon-row">' +
        '<a class="icon-link" href="https://github.com/YANFEI4992" target="_blank" rel="noopener" title="GitHub">' + ICON.gh + '</a>' +
      '</div>' +
    '</div>';
  document.body.insertBefore(side, document.body.firstChild);

  /* ---- 主题 ---- */
  var KEY = 'mzm-mode';
  var mode = 'auto';
  try { mode = localStorage.getItem(KEY) || 'auto'; } catch (e) {}

  function effective(m) {
    if (m === 'auto') {
      return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    }
    return m;
  }
  function paint() {
    var t = effective(mode);
    document.documentElement.setAttribute('data-theme', t);
    var btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = t === 'dark' ? ICON.moon : ICON.sun;
    var menu = document.getElementById('theme-menu');
    if (menu) {
      menu.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-mode') === mode);
      });
    }
  }
  paint();

  document.getElementById('theme-btn').addEventListener('click', function (e) {
    e.stopPropagation();
    document.getElementById('theme-menu').classList.toggle('open');
  });
  document.getElementById('theme-menu').querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.getAttribute('data-mode');
      try { localStorage.setItem(KEY, mode); } catch (e) {}
      paint();
      document.getElementById('theme-menu').classList.remove('open');
    });
  });
  document.addEventListener('click', function () {
    var m = document.getElementById('theme-menu');
    if (m) m.classList.remove('open');
  });
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
      if (mode === 'auto') paint();
    });
  }

  /* ---- 搜索：在本页的卡片里过滤 ---- */
  var field = document.querySelector('.search input');
  if (field) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.cards > .card'));
    field.addEventListener('input', function () {
      var q = field.value.trim().toLowerCase();
      cards.forEach(function (c) {
        var hit = !q || c.textContent.toLowerCase().indexOf(q) > -1;
        c.style.display = hit ? '' : 'none';
      });
    });
  }
})();
