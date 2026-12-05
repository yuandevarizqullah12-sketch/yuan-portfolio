/* ==========================================================================
   Yuan — Personal Portfolio
   main.js — config, Spotify, Pexels profile, project links, image fallback,
             navigation, lightbox
   ========================================================================== */
(function () {
  'use strict';

  /* ==========================================================================
     SPOTIFY CONFIGURATION
     ==========================================================================
     Each value may be:
       - null (slot shows placeholder)
       - A full URL: "https://open.spotify.com/track/3aCKAkMx3yfaj3AO5Gz47e"
                     "https://open.spotify.com/track/3vv9phIu6Y1vX3jcqaGz5Z"
       - A bare track ID: "3vv9phIu6Y1vX3jcqaGz5Z"  (defaults to track type)

     Album embeds render at 232px tall (shows tracklist).
     Track embeds render at 152px tall (compact).
     ========================================================================== */
  var SPOTIFY_TRACKS = {
    // Preserved from previous configuration: album "Human After All" by Daft Punk
    humanAfterAll:       "3aCKAkMx3yfaj3AO5Gz47e",
    roses:               "3vv9phIu6Y1vX3jcqaGz5Z",
    nobodyComparesToYou: "17ejRbr6B8l9zdqgCZsn4m"
  };

  /* ==========================================================================
     PEXELS PROFILE URL
     ==========================================================================
     Set this to the full URL of your Pexels profile once available.
     Example: "https://www.pexels.com/@yourusername/"

     While null, the "Explore Yuan on Pexels" button on photography.html
     is rendered in a visibly disabled state and cannot be clicked.

     Per the brief, this must be the SINGLE point of configuration —
     the button itself hydrates from this value.
     ========================================================================== */
  var PEXELS_PROFILE_URL = "https://www.pexels.com/@yuanframes";

  /* ==========================================================================
     PROJECT LINKS
     ==========================================================================
     Passgen is HARDCODED in technology.html and is not configured here.
     Yosemite Info and Forgotten Worlds still use placeholder links.
     Fill in a full https:// URL below to activate each link.
     ========================================================================== */
  var PROJECT_URLS = {
    yosemiteWebsite:        "https://yosemite-info.vercel.app",
    forgottenWorldsWebsite: "https://forgotten-world-delta.vercel.app",
    yosemiteRepo:           "https://github.com/yuandevarizqullah12-sketch/yosemite-info",
    forgottenWorldsRepo:    "https://github.com/yuandevarizqullah12-sketch/forgotten-world"
  };

  /* ---- Spotify ------------------------------------------------------ */

  function parseSpotify(input) {
    if (!input) return null;
    var str = String(input).trim();

    var urlMatch = str.match(/\/(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]{10,})/);
    if (urlMatch) return { type: urlMatch[1], id: urlMatch[2] };

    if (/^[A-Za-z0-9]{10,}$/.test(str)) return { type: 'track', id: str };

    return null;
  }

  function spotifyHeight(type) {
    return (type === 'album' || type === 'playlist' || type === 'show') ? '232' : '152';
  }

  function buildSpotifyIframe(parsed, label) {
    var iframe = document.createElement('iframe');
    iframe.src = 'https://open.spotify.com/embed/' + parsed.type + '/' + parsed.id +
                 '?utm_source=generator';
    iframe.width = '100%';
    iframe.height = spotifyHeight(parsed.type);
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('loading', 'lazy');
    iframe.setAttribute('allow', 'encrypted-media; clipboard-write; picture-in-picture');
    iframe.setAttribute('title', 'Spotify: ' + label);
    return iframe;
  }

  document.querySelectorAll('[data-spotify-slot]').forEach(function (slot) {
    var key = slot.getAttribute('data-spotify-slot');
    var parsed = parseSpotify(SPOTIFY_TRACKS[key]);
    if (!parsed) return;

    var frame = slot.querySelector('.spotify-slot-frame');
    if (!frame) return;

    var labelEl = slot.querySelector('.spotify-slot-label');
    var label = labelEl ? labelEl.textContent : key;

    frame.setAttribute('data-type', parsed.type);
    frame.innerHTML = '';
    frame.appendChild(buildSpotifyIframe(parsed, label));
  });

  /* ---- Pexels profile hydration ------------------------------------ */

  document.querySelectorAll('[data-pexels-profile]').forEach(function (link) {
    if (PEXELS_PROFILE_URL && /^https?:\/\/(www\.)?pexels\.com\//i.test(PEXELS_PROFILE_URL)) {
      link.href = PEXELS_PROFILE_URL;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.removeAttribute('aria-disabled');
    } else {
      // Keep the placeholder href but block navigation. The CSS rule
      // [aria-disabled="true"] adds pointer-events: none; the click guard
      // below also blocks keyboard activation.
      link.href = '#';
      link.setAttribute('aria-disabled', 'true');
    }
  });

  /* ---- Navigation --------------------------------------------------- */

  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');

  function setMenu(open) {
    if (!nav || !menuToggle) return;
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    var desktop = window.matchMedia('(min-width: 861px)');
    var onBreakpoint = function (event) { if (event.matches) setMenu(false); };
    if (typeof desktop.addEventListener === 'function') desktop.addEventListener('change', onBreakpoint);
    else if (typeof desktop.addListener === 'function') desktop.addListener(onBreakpoint);
  }

  /* ---- Placeholder guard ------------------------------------------- */
  /* Any link still carrying [data-placeholder] is non-navigable. Passgen
     and the Pexels profile button (when configured) do not carry it. */

  document.addEventListener('click', function (event) {
    var placeholder = event.target.closest('[data-placeholder]');
    if (placeholder) event.preventDefault();
  });

  /* ---- Project link hydration -------------------------------------- */

  document.querySelectorAll('[data-project-link]').forEach(function (link) {
    var key = link.getAttribute('data-project-link');
    var url = PROJECT_URLS[key];

    if (url && /^https?:\/\//i.test(url)) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.removeAttribute('aria-disabled');
      link.removeAttribute('data-placeholder');
    } else {
      link.setAttribute('aria-disabled', 'true');
      if (!link.hasAttribute('data-placeholder')) {
        link.setAttribute('data-placeholder', key + '-unconfigured');
      }
    }
  });

  /* ---- Project image fallback -------------------------------------- */
  /* If a project screenshot file is missing, the styled placeholder is
     shown instead of a broken image icon. No extension chain — the brief
     specifies exact filenames. */

  document.querySelectorAll('.project-image').forEach(function (img) {
    function markEmpty() {
      var media = img.closest('.project-media');
      if (media) media.classList.add('is-empty');
    }

    if (img.complete && img.naturalWidth === 0) {
      markEmpty();
    } else {
      img.addEventListener('error', markEmpty);
    }
  });

  /* ---- Photography lightbox ---------------------------------------- */

  var gallery = document.querySelector('[data-gallery]');
  var lightbox = document.getElementById('lightbox');

  if (gallery && lightbox) {
    var triggers = Array.prototype.slice.call(gallery.querySelectorAll('[data-lightbox-trigger]'));
    var imageEl = lightbox.querySelector('.lightbox-image');
    var counterEl = lightbox.querySelector('.lightbox-counter');
    var closeEl = lightbox.querySelector('[data-lightbox-close]');
    var prevEl = lightbox.querySelector('[data-lightbox-prev]');
    var nextEl = lightbox.querySelector('[data-lightbox-next]');
    var index = 0;
    var lastTrigger = null;

    function show(newIndex) {
      index = (newIndex + triggers.length) % triggers.length;
      var trigger = triggers[index];
      var img = trigger.querySelector('img');
      imageEl.src = img.getAttribute('src');
      imageEl.alt = trigger.getAttribute('aria-label') || '';
      counterEl.textContent = (index + 1) + ' / ' + triggers.length;
    }

    function openLightbox(i, trigger) {
      lastTrigger = trigger;
      lightbox.hidden = false;
      document.body.classList.add('no-scroll');
      show(i);
      closeEl.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove('no-scroll');
      imageEl.removeAttribute('src');
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    triggers.forEach(function (trigger, i) {
      trigger.addEventListener('click', function () { openLightbox(i, trigger); });
    });

    closeEl.addEventListener('click', closeLightbox);
    prevEl.addEventListener('click', function () { show(index - 1); });
    nextEl.addEventListener('click', function () { show(index + 1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); }
      else if (event.key === 'ArrowLeft') { show(index - 1); }
      else if (event.key === 'ArrowRight') { show(index + 1); }
      else if (event.key === 'Tab') {
        var items = [closeEl, prevEl, nextEl];
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }
})();