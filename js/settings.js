/* ==========================================================================
   Yuan — Personal Portfolio
   settings.js — theme management and settings drawer
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'yuan-theme';
  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  var root = document.documentElement;
  var i18n = window.Yuan && window.Yuan.i18n;

  var drawer = document.getElementById('settings-drawer');
  var overlay = document.getElementById('settings-overlay');
  var toggle = document.getElementById('settings-toggle');
  var closeBtn = document.getElementById('settings-close');

  var themeButtons = drawer ? Array.prototype.slice.call(drawer.querySelectorAll('[data-theme-option]')) : [];
  var langButtons = drawer ? Array.prototype.slice.call(drawer.querySelectorAll('[data-lang-option]')) : [];

  var isOpen = false;
  var lastFocused = null;

  function getTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme, persist) {
    var value = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', value);

    if (persist !== false) {
      try { localStorage.setItem(THEME_KEY, value); } catch (e) {}
    }

    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-theme-option') === value ? 'true' : 'false');
    });

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', value === 'light' ? '#F5F5F2' : '#101112');
  }

  function syncLanguageButtons() {
    var lang = i18n ? i18n.getLang() : 'en';
    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-option') === lang ? 'true' : 'false');
    });
  }

  function focusableItems() {
    if (!drawer) return [];
    return Array.prototype.slice.call(drawer.querySelectorAll(FOCUSABLE))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openDrawer() {
    if (!drawer || isOpen) return;
    isOpen = true;
    lastFocused = document.activeElement;

    drawer.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');

    window.setTimeout(function () {
      if (closeBtn) closeBtn.focus();
    }, 60);
  }

  function closeDrawer() {
    if (!drawer || !isOpen) return;
    isOpen = false;

    drawer.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');

    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      if (isOpen) closeDrawer(); else openDrawer();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  if (drawer) {
    drawer.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      var items = focusableItems();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      closeDrawer();
    }
  });

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-theme-option'));
    });
  });

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!i18n) return;
      i18n.setLang(btn.getAttribute('data-lang-option'));
      syncLanguageButtons();
    });
  });

  document.addEventListener('yuan:langchange', syncLanguageButtons);

  applyTheme(getTheme(), false);
  syncLanguageButtons();
})();