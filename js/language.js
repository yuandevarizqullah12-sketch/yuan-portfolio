/* ==========================================================================
   Yuan — Personal Portfolio
   language.js — single source of truth for all user-facing text
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'yuan-lang';
  var DEFAULT_LANG = 'en';
  var SUPPORTED = ['id', 'en'];

  var translations = {
    en: {
      meta: {
        title: {
          home: 'Yuan — Personal Portfolio',
          photography: 'Photography — Yuan',
          technology: 'Technology — Yuan'
        },
        desc: {
          home: 'A little space to share what I capture, build, and enjoy.',
          photography: 'Aerial photography, sunrise and sunset — selected photographs by Yuan.',
          technology: 'Development, experimentation, and progress — the technology journal of Yuan.'
        }
      },
      nav: {
        home: 'Home',
        photography: 'Photography',
        technology: 'Technology',
        settings: 'Settings',
        menu: 'Menu',
        primary: 'Primary',
        brand: 'Yuan — Home',
        skip: 'Skip to content'
      },
      hero: {
        eyebrow: 'Personal portfolio',
        headline: 'Moments, from my perspective.',
        description: 'A little space to share what I capture, build, and enjoy.',
        ctaPhotography: 'Explore Photography',
        ctaTechnology: 'Explore Technology'
      },
      music: {
        eyebrow: 'Listening',
        title: 'Music',
        description: 'I tend to enjoy music that leans towards house, electronic, funk, and pop because these genres bring a sense of movement and experimental energy. Some of my favorite artists include The Chainsmokers, Gryffin, and Daft Punk.',
        placeholder: 'Spotify player appears here once a track URL is configured.'
      },
      about: {
        eyebrow: 'About',
        title: 'Hello, wherever you are.',
        p1: 'Hello everyone, wherever you are. My name is Yuan. I am a student from Indonesia interested in technology, photography, and space.',
        p2: 'I enjoy exploring and experimenting with things independently, simply because I find the process of trying and discovering something new enjoyable.'
      },
      settings: {
        title: 'Settings',
        close: 'Close settings',
        appearance: 'Appearance',
        language: 'Language',
        dark: 'Dark',
        light: 'Light'
      },
      footer: {
        tagline: 'Moments, from my perspective.',
        instagram: 'Instagram',
        tiktok: 'TikTok',
        x: 'X',
        youtube: 'YouTube'
      },
      photo: {
        eyebrow: 'Gallery',
        title: 'Photography',
        subtitle: 'Aerial photography, sunrise, and sunset.',
        description1: 'I am also interested in photography, particularly aerial photography, where I can explore interesting perspectives from a different point of view.',
        description2: 'However, aerial photography comes with its own challenges, including flight regulations. I also enjoy photographs captured against sunrise and sunset backgrounds because both offer meaningful and interesting perspectives.',
        galleryLabel: 'Photograph gallery',
        open1: 'Open photograph 1',
        open2: 'Open photograph 2',
        open3: 'Open photograph 3',
        open4: 'Open photograph 4',
        open5: 'Open photograph 5',
        viewer: 'Photograph viewer',
        closeViewer: 'Close viewer',
        prev: 'Previous photograph',
        next: 'Next photograph',
        explorePexelsProfile: 'Explore Yuan on Pexels',
        explorePexelsProfileLabel: 'Explore Yuan on Pexels (opens in a new tab)'
      },
      technology: {
        eyebrow: 'Journal',
        title: 'Technology',
        subtitle: 'Development, experimentation, and progress.',
        historyEyebrow: 'Development history',
        historyTitle: 'How it started',
        h1: 'I started my website development journey in late 2025, while I was taking my final semester exams. My first project was Passgen, a simple project designed to generate random passwords.',
        h2: 'At that time, AI technologies such as ChatGPT helped me throughout the development process. I initially used Firebase Hosting. Over time, I moved to Vercel for deployment and GitHub for repository management and version control.',
        h3: 'My use of AI assistants also evolved, from ChatGPT to DeepSeek, and now Claude helps me with website development.',
        h4: 'One of my latest projects is Forgotten Worlds, an exploration of human-made objects left behind during lunar and Martian exploration.',
        h5: 'Every process brings its own progress.',
        stackEyebrow: 'Stack',
        stackTitle: 'Tools & Technologies',
        groupDev: 'Development',
        groupDeploy: 'Deployment & repository',
        aiEyebrow: 'AI assistants',
        aiTitle: 'AI assistant progression',
        aiNote: 'These are the AI assistants that helped along the way — from ChatGPT, to DeepSeek, and now Claude.',
        projectsEyebrow: 'Selected work',
        projectsTitle: 'Projects'
      },
      projects: {
        visit: 'Visit website',
        repo: 'GitHub repository',
        imagePlaceholder: 'Project screenshot placeholder',
        screenshotPending: 'Screenshot pending',
        p1: { desc: 'A simple application designed to generate random passwords.' },
        p2: { desc: 'A website project about Yosemite.' },
        p3: {
          desc: 'An exploration of human-made objects and equipment left behind during lunar and Martian exploration.',
          context: 'Connected to the NASA Space Apps Challenge concept “Abandoned but not Forgotten.”'
        }
      }
    },

    id: {
      meta: {
        title: {
          home: 'Yuan — Portofolio Pribadi',
          photography: 'Fotografi — Yuan',
          technology: 'Teknologi — Yuan'
        },
        desc: {
          home: 'Sebuah ruang kecil untuk berbagi apa yang saya abadikan, bangun, dan nikmati.',
          photography: 'Fotografi udara, matahari terbit dan terbenam — pilihan foto oleh Yuan.',
          technology: 'Perjalanan, eksperimen, dan perkembangan — jurnal teknologi Yuan.'
        }
      },
      nav: {
        home: 'Home',
        photography: 'Fotografi',
        technology: 'Teknologi',
        settings: 'Pengaturan',
        menu: 'Menu',
        primary: 'Utama',
        brand: 'Yuan — Beranda',
        skip: 'Lewati ke konten'
      },
      hero: {
        eyebrow: 'Portofolio pribadi',
        headline: 'Momen, dari sudut pandang saya.',
        description: 'Sebuah ruang kecil untuk berbagi apa yang saya abadikan, bangun, dan nikmati.',
        ctaPhotography: 'Jelajahi Fotografi',
        ctaTechnology: 'Jelajahi Teknologi'
      },
      music: {
        eyebrow: 'Mendengarkan',
        title: 'Musik',
        description: 'Saya lebih menyukai musik yang mengarah ke house, electronic, funk, dan pop karena keempat genre tersebut memberikan energi gerakan maupun energi eksperimental. Beberapa artis favorit saya adalah The Chainsmokers, Gryffin, dan Daft Punk.',
        placeholder: 'Pemutar Spotify akan muncul di sini setelah URL track dikonfigurasi.'
      },
      about: {
        eyebrow: 'Tentang',
        title: 'Halo, di mana pun kalian berada.',
        p1: 'Halo semuanya, di mana pun kalian berada. Nama saya Yuan. Saya adalah seorang pelajar dari Indonesia yang tertarik pada teknologi, fotografi, dan luar angkasa.',
        p2: 'Saya menikmati eksperimen bebas yang bisa saya lakukan sendiri, karena proses mengeksplorasi dan mencoba sesuatu merupakan bagian yang saya nikmati.'
      },
      settings: {
        title: 'Pengaturan',
        close: 'Tutup pengaturan',
        appearance: 'Tampilan',
        language: 'Bahasa',
        dark: 'Gelap',
        light: 'Terang'
      },
      footer: {
        tagline: 'Momen, dari sudut pandang saya.',
        instagram: 'Instagram',
        tiktok: 'TikTok',
        x: 'X',
        youtube: 'YouTube'
      },
      photo: {
        eyebrow: 'Galeri',
        title: 'Fotografi',
        subtitle: 'Fotografi udara, matahari terbit, dan terbenam.',
        description1: 'Saya juga tertarik pada fotografi, khususnya aerial photography, di mana saya bisa melihat perspektif yang menarik dan bisa dieksplorasi lebih jauh.',
        description2: 'Meskipun begitu, aerial photography memiliki tantangannya sendiri, salah satunya adalah regulasi penerbangan. Saya juga menyukai foto dengan latar belakang sunrise ataupun sunset karena keduanya memiliki makna yang bagus dan menarik.',
        galleryLabel: 'Galeri foto',
        open1: 'Buka foto 1',
        open2: 'Buka foto 2',
        open3: 'Buka foto 3',
        open4: 'Buka foto 4',
        open5: 'Buka foto 5',
        viewer: 'Penampil foto',
        closeViewer: 'Tutup penampil',
        prev: 'Foto sebelumnya',
        next: 'Foto berikutnya',
        explorePexelsProfile: 'Jelajahi Yuan di Pexels',
        explorePexelsProfileLabel: 'Jelajahi Yuan di Pexels (terbuka di tab baru)'
      },
      technology: {
        eyebrow: 'Jurnal',
        title: 'Teknologi',
        subtitle: 'Perjalanan, eksperimen, dan perkembangan.',
        historyEyebrow: 'Sejarah pengembangan',
        historyTitle: 'Bagaimana semuanya dimulai',
        h1: 'Saya memulai perjalanan membuat website pada akhir tahun 2025, ketika sedang menjalani ujian akhir semester. Project pertama saya adalah Passgen, sebuah project yang digunakan untuk membuat password secara acak.',
        h2: 'Pada saat itu, teknologi AI seperti ChatGPT membantu saya dalam proses pengembangan. Untuk hosting, saya awalnya menggunakan Firebase Hosting. Seiring berjalannya waktu, saya mulai beralih ke Vercel untuk deployment dan GitHub untuk pengelolaan repository serta version control.',
        h3: 'Saya juga mengalami perkembangan dalam penggunaan AI, mulai dari ChatGPT, kemudian DeepSeek, hingga sekarang menggunakan Claude untuk membantu proses pengembangan website.',
        h4: 'Salah satu project terbaru saya adalah Forgotten Worlds, sebuah project yang mengeksplorasi benda-benda buatan manusia yang ditinggalkan selama eksplorasi Bulan dan Mars.',
        h5: 'Setiap proses pasti memiliki perkembangan.',
        stackEyebrow: 'Perangkat',
        stackTitle: 'Tools & Technologies',
        groupDev: 'Pengembangan',
        groupDeploy: 'Deployment & repositori',
        aiEyebrow: 'Asisten AI',
        aiTitle: 'Perkembangan asisten AI',
        aiNote: 'Ini adalah asisten AI yang membantu sepanjang perjalanan — dari ChatGPT, lalu DeepSeek, dan sekarang Claude.',
        projectsEyebrow: 'Karya pilihan',
        projectsTitle: 'Project'
      },
      projects: {
        visit: 'Kunjungi website',
        repo: 'Repositori GitHub',
        imagePlaceholder: 'Placeholder tangkapan layar project',
        screenshotPending: 'Tangkapan layar menyusul',
        p1: { desc: 'Aplikasi sederhana yang dirancang untuk membuat password secara acak.' },
        p2: { desc: 'Sebuah project website tentang Yosemite.' },
        p3: {
          desc: 'Sebuah eksplorasi benda dan peralatan buatan manusia yang ditinggalkan selama eksplorasi Bulan dan Mars.',
          context: 'Terhubung dengan konsep NASA Space Apps Challenge “Abandoned but not Forgotten.”'
        }
      }
    }
  };

  var current = DEFAULT_LANG;

  function isSupported(lang) { return SUPPORTED.indexOf(lang) !== -1; }

  function readStored() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return isSupported(value) ? value : null;
    } catch (e) { return null; }
  }

  function lookup(dict, key) {
    return key.split('.').reduce(function (acc, part) {
      return acc && typeof acc === 'object' && part in acc ? acc[part] : undefined;
    }, dict);
  }

  function t(key) {
    var value = lookup(translations[current], key);
    if (typeof value === 'undefined') value = lookup(translations.en, key);
    return typeof value === 'undefined' ? key : value;
  }

  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var spec = el.getAttribute('data-i18n-attr');
      spec.split(',').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    var page = document.body ? document.body.getAttribute('data-page') : null;
    if (page) {
      var titleKey = 'meta.title.' + page;
      var title = t(titleKey);
      if (title !== titleKey) document.title = title;
    }

    document.documentElement.setAttribute('lang', current);
  }

  function setLang(lang) {
    current = isSupported(lang) ? lang : DEFAULT_LANG;
    var scrollY = window.scrollY;
    try { localStorage.setItem(STORAGE_KEY, current); } catch (e) {}
    apply();
    window.scrollTo(0, scrollY);
    document.dispatchEvent(new CustomEvent('yuan:langchange', { detail: { lang: current } }));
  }

  function init() {
    current = readStored() || DEFAULT_LANG;
    apply();
    document.dispatchEvent(new CustomEvent('yuan:langchange', { detail: { lang: current } }));
  }

  window.Yuan = window.Yuan || {};
  window.Yuan.i18n = {
    t: t,
    apply: apply,
    setLang: setLang,
    getLang: function () { return current; },
    supported: SUPPORTED.slice()
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();