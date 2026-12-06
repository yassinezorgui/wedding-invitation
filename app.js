/* ==========================================================================
   Youssef & Rania — Dynamic Wedding Invitation Engine
   - Responsive 60/120fps Damped Scroll Choreography (Mobile Touch & Desktop)
   - Trilingual Switcher: English (EN) · Français (FR) · العربية (AR + RTL)
   - Continuous Wedding Song with Immediate Shutdown on Page Quit / Hide / Blur
   - Scroll-Drawn Golden Timeline Thread, Photo Parallax & Live Countdown
   ========================================================================== */

(() => {
  "use strict";

  const WEDDING_DATE_ISO = "2026-12-20T19:00:00+01:00";
  const LANG_ORDER = ["ar", "fr", "en"];

  const TRANSLATIONS = {
    en: {
      code: "EN",
      dir: "ltr",
      pageTitle: "Youssef & Rania — Wedding Invitation",
      skipToContent: "Skip to invitation",
      controlsRegion: "Language and music controls",
      langBtnLabel: "EN — Switch language to Français",
      muteMusic: "Mute wedding music",
      unmuteMusic: "Play wedding music",
      heroEyebrow: "In the Name of God · The Zorgui Families",
      fathersNames: "Moktar Zorgui & Lamjed Zorgui",
      fathersInviteLine: "Cordially invite you to celebrate the wedding of their children",
      coupleNames: "Youssef & Rania",
      openEnvelopeAria: "Open invitation envelope",
      scrollToOpen: "Scroll down or click the seal to open",
      mobileSwipeToOpen: "Swipe up to open the invitation",
      cardLine1: "Joining in marriage",
      shortDateChip: "20 · 12 · 2026",
      blessingVerse: "“Two souls with but a single thought, two hearts that beat as one.”",
      formalInviteBody: "Mr. Moktar Zorgui and Mr. Lamjed Zorgui joyfully request the honor of your presence to celebrate the marriage of their children, Youssef & Rania, and share an evening of love, family, and timeless memories.",
      weddingDateLabel: "Sunday · December 20, 2026",
      polaroidAlt: "Golden-hour floral wedding arch overlooking misty green hills",
      timelessQuote: "Where special moments become timeless memories…",
      twoSoulsCaption: "Two hearts, one promise, forever intertwined.",
      driveEyebrow: "Shared Ceremony Album",
      driveTitle: "Share Your Photos With Us",
      driveGuideNote: "Captured a special moment during the celebration? Open our shared Google Drive folder below, tap “+ New → File upload”, and add your favorite photos and videos from the ceremony so we can cherish every memory together.",
      driveBtnLabel: "Upload Ceremony Photos",
      countingDownLabel: "Counting down to our celebration",
      countdownAria: "Countdown to the wedding",
      days: "DAYS",
      hours: "HOURS",
      minutes: "MINUTES",
      seconds: "SECONDS",
      programmeEyebrow: "Order of Events",
      detailsHeading: "The Wedding Evening",
      detailsSubheading: "Join us for an unforgettable celebration",
      dinnerTime: "7:00 PM",
      dinnerTitle: "Festive Wedding Dinner",
      dinnerDesc: "Warm welcome and gourmet celebratory dinner shared with family and dear friends.",
      contractTime: "9:00 PM",
      contractTitle: "Marriage Contract",
      contractDesc: "Sacred vows, blessings, and the official signing of our marriage covenant.",
      receptionTime: "Following",
      receptionTitle: "Wedding Reception & Soirée",
      receptionDesc: "Music, dancing, cake cutting, and joyful celebration late into the evening.",
      venueTitle: "Wedding Venue",
      venueName: "Salle des Fêtes Militaire, Denden",
      venueRegion: "Denden · Manouba, Greater Tunis",
      venueHint: "Tap the interactive minimap to launch turn-by-turn directions in Google Maps.",
      openGoogleMaps: "Open in Google Maps",
      minimapAlt: "Minimap of Salle des Fêtes Militaire in Denden — open in Google Maps",
      tapMapShort: "Directions ↗",
      sealEnvelopeCue: "Keep scrolling to seal your invitation ↓",
      closingEyebrow: "With all our love",
      closingSubtitle: "We can’t wait to celebrate with you",
      closingCardLine1: "Save the Date",
      closingCardLine2: "December 20, 2026 · 7:00 PM",
      sealedWithLove: "Sealed with love · Replay from top",
      announcedLang: "Language switched to English"
    },

    fr: {
      code: "FR",
      dir: "ltr",
      pageTitle: "Youssef & Rania — Faire-part de Mariage",
      skipToContent: "Aller à l’invitation",
      controlsRegion: "Contrôles de langue et de musique",
      langBtnLabel: "FR — Changer la langue en العربية",
      muteMusic: "Couper la musique de mariage",
      unmuteMusic: "Activer la musique de mariage",
      heroEyebrow: "Au Nom de Dieu · Les Familles Zorgui",
      fathersNames: "Moktar Zorgui & Lamjed Zorgui",
      fathersInviteLine: "Ont l’honneur et le plaisir de vous convier au mariage de leurs enfants",
      coupleNames: "Youssef & Rania",
      openEnvelopeAria: "Ouvrir l’enveloppe d’invitation",
      scrollToOpen: "Faites défiler ou cliquez sur le sceau pour ouvrir",
      mobileSwipeToOpen: "Glissez vers le haut pour ouvrir l’invitation",
      cardLine1: "L’union de",
      shortDateChip: "20 · 12 · 2026",
      blessingVerse: "« Deux âmes unies par une même promesse, deux cœurs qui battent à l’unisson. »",
      formalInviteBody: "Monsieur Moktar Zorgui et Monsieur Lamjed Zorgui ont l’immense joie de vous convier à la soirée de mariage de leurs enfants, Youssef & Rania, afin de partager ensemble des instants précieux d’amour et de bonheur.",
      weddingDateLabel: "Dimanche · 20 Décembre 2026",
      polaroidAlt: "Arche florale de mariage au coucher du soleil",
      timelessQuote: "Là où les instants précieux deviennent des souvenirs éternels…",
      twoSoulsCaption: "Deux cœurs, une promesse, unis pour toujours.",
      driveEyebrow: "Album Photo Partagé",
      driveTitle: "Partagez Vos Photos Avec Nous",
      driveGuideNote: "Vous avez immortalisé un bel instant de la soirée ? Ouvrez notre dossier Google Drive ci-dessous, appuyez sur « + Nouveau → Importer des fichiers » et ajoutez vos photos et vidéos de la cérémonie pour que nous gardions chaque souvenir.",
      driveBtnLabel: "Ajouter vos photos sur Drive",
      countingDownLabel: "Compte à rebours avant le grand jour",
      countdownAria: "Compte à rebours avant le mariage",
      days: "JOURS",
      hours: "HEURES",
      minutes: "MINUTES",
      seconds: "SECONDES",
      programmeEyebrow: "Déroulement de la Soirée",
      detailsHeading: "Programme du Mariage",
      detailsSubheading: "Partagez avec nous une soirée inoubliable",
      dinnerTime: "19h00",
      dinnerTitle: "Dîner de Mariage",
      dinnerDesc: "Accueil chaleureux des invités suivi d’un dîner raffiné en famille et entre amis.",
      contractTime: "21h00",
      contractTitle: "Contrat de Mariage",
      contractDesc: "Échange des vœux, bénédictions et signature officielle de l’acte de mariage.",
      receptionTime: "Soirée",
      receptionTitle: "Réception & Soirée Festive",
      receptionDesc: "Musique, pièce montée et célébration joyeuse tout au long de la soirée.",
      venueTitle: "Lieu de Réception",
      venueName: "Salle des Fêtes Militaire, Denden",
      venueRegion: "Denden · La Manouba, Grand Tunis",
      venueHint: "Appuyez sur la mini-carte interactive pour ouvrir l’itinéraire dans Google Maps.",
      openGoogleMaps: "Ouvrir dans Google Maps",
      minimapAlt: "Mini-carte de la Salle des Fêtes Militaire à Denden — ouvrir Google Maps",
      tapMapShort: "Itinéraire ↗",
      sealEnvelopeCue: "Continuez à défiler pour sceller l’invitation ↓",
      closingEyebrow: "Avec toute notre affection",
      closingSubtitle: "Nous avons hâte de célébrer ce jour avec vous",
      closingCardLine1: "Retenez la Date",
      closingCardLine2: "20 Décembre 2026 · 19h00",
      sealedWithLove: "Scellé avec amour · Revoir depuis le début",
      announcedLang: "Langue changée en Français"
    },

    ar: {
      code: "ع",
      dir: "rtl",
      pageTitle: "يوسف و رانية — دعوة زفاف",
      skipToContent: "الانتقال إلى الدعوة",
      controlsRegion: "أدوات اللغة والموسيقى",
      langBtnLabel: "ع — تغيير اللغة إلى English",
      muteMusic: "كتم موسيقى الزفاف",
      unmuteMusic: "تشغيل موسيقى الزفاف",
      heroEyebrow: "بسم الله الرحمن الرحيم · أفراح عائلة زرقي",
      fathersNames: "مختار زرقي و لامجد زرقي",
      fathersInviteLine: "يتشرّفان بدعوتكم لحضور حفل زفاف ولديهما",
      coupleNames: "يوسف و رانية",
      openEnvelopeAria: "فتح ظرف الدعوة",
      scrollToOpen: "مرّر للأسفل أو اضغط على الختم لفتح الدعوة",
      mobileSwipeToOpen: "اسحب الشاشة للأعلى لفتح الدعوة",
      cardLine1: "فرحة زفاف العروسين",
      shortDateChip: "20 · 12 · 2026",
      blessingVerse: "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾",
      formalInviteBody: "يتشرّف السيّد مختار زرقي والسيّد لامجد زرقي بدعوتكم لمشاركتهم فرحة زفاف ولديهما يوسف و رانية في أمسية تجمع الأحبّة على المودّة والبهجة.",
      weddingDateLabel: "الأحد · 20 ديسمبر 2026",
      polaroidAlt: "قوس زهور الزفاف عند الغروب فوق التلال الخضراء",
      timelessQuote: "حيث تتحوّل اللحظات الجميلة إلى ذكريات خالدة...",
      twoSoulsCaption: "قلبان يجمعهما عهد واحد ومودّة دائمة.",
      driveEyebrow: "ألبوم صور الحفل المشترك",
      driveTitle: "شاركونا أجمل صوركم من السهرة",
      driveGuideNote: "التقطتم لحظات جميلة خلال الحفل؟ افتحوا مجلّد Google Drive المشترك عبر الزر أدناه، ثم اضغطوا على «+ جديد ← تحميل ملف» لرفع صوركم ومقاطع الفيديو وتوثيق هذه الذكرى الغالية معنا.",
      driveBtnLabel: "ارفعوا صور الحفل هنا",
      countingDownLabel: "العدّ التنازلي لليلة العمر",
      countdownAria: "العد التنازلي لموعد الزفاف",
      days: "أيام",
      hours: "ساعات",
      minutes: "دقائق",
      seconds: "ثوانٍ",
      programmeEyebrow: "فقرات السهرة",
      detailsHeading: "برنامج حفل الزفاف",
      detailsSubheading: "تكتمل فرحتنا بحضوركم وتشريفكم",
      dinnerTime: "7:00 مساءً",
      dinnerTitle: "مأدبة العشاء",
      dinnerDesc: "استقبال الضيوف الكرام وتناول وجبة العشاء في أجواء عائلية دافئة.",
      contractTime: "9:00 مساءً",
      contractTitle: "مراسم عقد القران",
      contractDesc: "عقد القران المبارك وتبادل التهاني والتبريكات.",
      receptionTime: "السهرة",
      receptionTitle: "حفل الزفاف والسهرة",
      receptionDesc: "أجواء الموسيقى والفرح والاحتفال برفقة الأحبّة طوال السهرة.",
      venueTitle: "مكان الحفل",
      venueName: "قاعة الأفراح العسكرية، الدندان",
      venueRegion: "الدندان · منوبة، تونس الكبرى",
      venueHint: "اضغط على الخريطة المصغّرة لفتح الاتجاهات مباشرة في خرائط Google.",
      openGoogleMaps: "فتح في خرائط Google",
      minimapAlt: "خريطة قاعة الأفراح العسكرية بالدندان — اضغط لفتح خرائط Google",
      tapMapShort: "الموقع ↗",
      sealEnvelopeCue: "واصل التمرير لإغلاق ظرف الدعوة ↓",
      closingEyebrow: "بكل المحبّة والتقدير",
      closingSubtitle: "بانتظار تشريفكم ومشاركتنا فرحتنا",
      closingCardLine1: "موعدنا معكم",
      closingCardLine2: "20 ديسمبر 2026 · 7:00 مساءً",
      sealedWithLove: "خُتمت بكل محبّة · العودة للأعلى",
      announcedLang: "تم تغيير اللغة إلى العربية"
    }
  };

  // DOM Elements
  const htmlEl = document.documentElement;
  const audioEl = document.getElementById("wedding-audio");
  const langToggleBtn = document.getElementById("lang-toggle");
  const langCodeEl = document.getElementById("lang-code");
  const langDots = document.querySelectorAll("[data-lang-dot]");
  const musicToggleBtn = document.getElementById("music-toggle");
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const backToTopBtn = document.getElementById("back-to-top-btn");
  const announcerEl = document.getElementById("sr-announcer");
  const scrollProgressBar = document.getElementById("scroll-progress-bar");

  let currentLang = detectInitialLanguage();
  let isUserMuted = false;
  let isAudioPlaying = false;
  let wasPlayingBeforeHide = false;

  /* --------------------------------------------------------------------------
     1. Trilingual Switcher (English · Français · العربية)
     -------------------------------------------------------------------------- */
  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = (params.get("lang") || "").toLowerCase();
    if (LANG_ORDER.includes(queryLang)) return queryLang;

    return "ar";
  }

  function applyLanguage(lang, announce = false) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;
    currentLang = lang;

    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", dict.dir);
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key]) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key]) el.setAttribute("alt", dict[key]);
    });

    if (langCodeEl) langCodeEl.textContent = dict.code;
    if (langToggleBtn) langToggleBtn.setAttribute("aria-label", dict.langBtnLabel);

    langDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.getAttribute("data-lang-dot") === lang);
    });

    // Update letter monogram slightly in Arabic for cultural polish
    document.querySelectorAll(".letter-monogram").forEach((el) => {
      el.textContent = lang === "ar" ? "ي ✦ ر" : "Y & R";
    });

    syncMusicControlsUI();

    try {
      localStorage.setItem("wedding_lang", lang);
    } catch (_) {
      // Ignore storage access errors
    }

    if (announce && announcerEl) {
      announcerEl.textContent = dict.announcedLang;
    }
  }

  function cycleLanguage() {
    const nextIdx = (LANG_ORDER.indexOf(currentLang) + 1) % LANG_ORDER.length;
    const nextLang = LANG_ORDER[nextIdx];

    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => applyLanguage(nextLang, true));
    } else {
      applyLanguage(nextLang, true);
    }
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", cycleLanguage);
  }

  /* --------------------------------------------------------------------------
     2. Background Marriage Song + Strict Forced Shutdown on Page Leave / Quit
     -------------------------------------------------------------------------- */
  function syncMusicControlsUI() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const active = isAudioPlaying && !isUserMuted && audioEl && !audioEl.paused;

    if (musicToggleBtn) {
      musicToggleBtn.classList.toggle("is-muted", !active);
      musicToggleBtn.classList.toggle("is-playing", active);
      musicToggleBtn.setAttribute("aria-label", active ? dict.muteMusic : dict.unmuteMusic);
    }
  }

  async function tryStartAudio() {
    if (!audioEl || isUserMuted || document.hidden) return;
    audioEl.muted = false;
    audioEl.volume = 0.52;
    try {
      await audioEl.play();
      isAudioPlaying = true;
      removeUnlockListeners();
      syncMusicControlsUI();
    } catch (_) {
      isAudioPlaying = false;
      syncMusicControlsUI();
    }
  }

  function forceStopAudioOnLeave(resetPosition = false) {
    if (!audioEl) return;
    if (!audioEl.paused) {
      wasPlayingBeforeHide = !isUserMuted;
    }
    audioEl.pause();
    if (resetPosition) {
      audioEl.muted = true;
      try {
        audioEl.currentTime = 0;
      } catch (_) {
        // Ignore seek errors on unloaded media
      }
    }
    isAudioPlaying = false;
    syncMusicControlsUI();
  }

  function toggleMusicMute(event) {
    if (event) event.stopPropagation();
    if (!audioEl) return;

    if (!audioEl.paused && !isUserMuted) {
      isUserMuted = true;
      wasPlayingBeforeHide = false;
      audioEl.muted = true;
      audioEl.pause();
      isAudioPlaying = false;
      removeUnlockListeners();
      syncMusicControlsUI();
    } else {
      isUserMuted = false;
      audioEl.muted = false;
      audioEl.volume = 0.52;
      audioEl.play().then(() => {
        isAudioPlaying = true;
        syncMusicControlsUI();
      }).catch(() => {
        isAudioPlaying = false;
        syncMusicControlsUI();
      });
    }
  }

  // Unlock background music on first natural touch/tap/click/keypress if browser blocked initial autoplay
  const unlockEvents = ["pointerdown", "touchstart", "keydown", "click"];
  function handleFirstGesture() {
    if (!isUserMuted && audioEl && audioEl.paused && !document.hidden) {
      tryStartAudio();
    } else if (!audioEl || !audioEl.paused || isUserMuted) {
      removeUnlockListeners();
    }
  }

  function removeUnlockListeners() {
    unlockEvents.forEach((evt) => {
      window.removeEventListener(evt, handleFirstGesture, { capture: true });
    });
  }

  unlockEvents.forEach((evt) => {
    window.addEventListener(evt, handleFirstGesture, { capture: true, passive: true });
  });

  if (musicToggleBtn) musicToggleBtn.addEventListener("click", toggleMusicMute);

  // STRICT SHUTDOWN whenever user quits, closes tab, switches tabs/apps, locks phone, or blurs window
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      forceStopAudioOnLeave(false);
    } else if (!isUserMuted && wasPlayingBeforeHide) {
      wasPlayingBeforeHide = false;
      tryStartAudio();
    }
  });

  window.addEventListener("pagehide", () => forceStopAudioOnLeave(true));
  window.addEventListener("beforeunload", () => forceStopAudioOnLeave(true));
  window.addEventListener("unload", () => forceStopAudioOnLeave(true));
  document.addEventListener("freeze", () => forceStopAudioOnLeave(false));

  window.addEventListener("blur", () => {
    // Shut down music immediately if user switches away to another window/app
    forceStopAudioOnLeave(false);
  });

  window.addEventListener("focus", () => {
    if (!document.hidden && !isUserMuted && wasPlayingBeforeHide) {
      wasPlayingBeforeHide = false;
      tryStartAudio();
    }
  });

  /* --------------------------------------------------------------------------
     3. Live Countdown Timer (Days : Hours : Minutes : Seconds)
     -------------------------------------------------------------------------- */
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const targetTimestamp = new Date(WEDDING_DATE_ISO).getTime();

  function pad2(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function updateCountdown() {
    const diffMs = Math.max(0, targetTimestamp - Date.now());
    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    if (cdDays) cdDays.textContent = pad2(days);
    if (cdHours) cdHours.textContent = pad2(hours);
    if (cdMinutes) cdMinutes.textContent = pad2(minutes);
    if (cdSeconds) cdSeconds.textContent = pad2(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* --------------------------------------------------------------------------
     4. Unified Responsive Dynamic Scroll Choreography Engine
        Works seamlessly on Mobile Touch, Tablet & Desktop Viewports
     -------------------------------------------------------------------------- */
  const openingTrack = document.getElementById("opening-track");
  const closingTrack = document.getElementById("closing-track");
  const openingRig = document.querySelector("#opening-envelope .envelope-rig");
  const closingRig = document.querySelector("#closing-envelope .envelope-rig");
  const heroHeading = document.getElementById("hero-heading");
  const closingHeading = document.getElementById("closing-heading");
  const openingPrompt = document.getElementById("opening-prompt");
  const heroTulip = document.getElementById("hero-tulip");
  const closingTulip = document.getElementById("closing-tulip");
  const petals = document.querySelectorAll(".petal");
  const parallaxPhotos = document.querySelectorAll("[data-photo-parallax]");
  const parallaxCards = document.querySelectorAll("[data-parallax]");
  const timelineStage = document.getElementById("timeline-stage");
  const timelineFill = document.getElementById("timeline-spine-fill");
  const timelineNodes = document.querySelectorAll("[data-tl-node]");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  function easeOutCubic(t) {
    const c = clamp01(t);
    return 1 - Math.pow(1 - c, 3);
  }

  function easeInOutCubic(t) {
    const c = clamp01(t);
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  }

  function mapRange(val, inMin, inMax, outMin, outMax, easeFn) {
    const raw = clamp01((val - inMin) / (inMax - inMin));
    const t = easeFn ? easeFn(raw) : raw;
    return outMin + t * (outMax - outMin);
  }

  function getStickyTrackProgress(trackEl) {
    if (!trackEl) return 0;
    const rect = trackEl.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 1;
    const runnable = Math.max(1, rect.height - vh);
    return clamp01(-rect.top / runnable);
  }

  function renderOpeningStage(p) {
    if (!openingRig) return;

    // 1. Crimson wax seal lifts, tilts & parts cleanly
    const sealOp = mapRange(p, 0.03, 0.23, 1, 0);
    const sealScale = mapRange(p, 0.03, 0.23, 1, 1.22, easeOutCubic);
    const sealY = mapRange(p, 0.03, 0.23, 0, -20, easeOutCubic);
    const sealRot = mapRange(p, 0.03, 0.23, 0, -11);

    // 2. Dusty slate-blue flap unfolds 0° -> 180° via seamless 90° tangent handoff
    const frontDeg = mapRange(p, 0.12, 0.45, 0, 89.5, easeInOutCubic);
    const frontOp = p <= 0.45 ? 1 : 0;
    const backDeg = mapRange(p, 0.45, 0.75, -89.5, 0, easeOutCubic);
    const backOp = p > 0.45 ? 1 : 0;

    // 3. Envelope pocket shifts gently downward while ivory letter rises 100% clear above pocket folds
    const isCompact = (window.innerWidth || 1024) <= 560;
    const maxRigShift = isCompact ? 34 : 26;
    const rigShiftY = mapRange(p, 0.32, 0.90, 0, maxRigShift, easeInOutCubic);
    const rigRot = mapRange(p, 0.15, 0.75, -1.2, 0, easeOutCubic);
    const cardDrop = mapRange(p, 0.38, 0.92, 106, 0, easeOutCubic);
    const cardScale = mapRange(p, 0.44, 0.92, 0.96, 1.02, easeOutCubic);

    openingRig.style.setProperty("--seal-opacity", sealOp.toFixed(3));
    openingRig.style.setProperty("--seal-scale", sealScale.toFixed(3));
    openingRig.style.setProperty("--seal-y", `${sealY.toFixed(1)}px`);
    openingRig.style.setProperty("--seal-rot", `${sealRot.toFixed(1)}deg`);
    openingRig.style.setProperty("--flap-front-deg", `${frontDeg.toFixed(2)}deg`);
    openingRig.style.setProperty("--flap-front-opacity", String(frontOp));
    openingRig.style.setProperty("--flap-back-deg", `${backDeg.toFixed(2)}deg`);
    openingRig.style.setProperty("--flap-back-opacity", String(backOp));
    openingRig.style.setProperty("--rig-shift-y", `${rigShiftY.toFixed(2)}%`);
    openingRig.style.setProperty("--rig-rot", `${rigRot.toFixed(2)}deg`);
    openingRig.style.setProperty("--card-drop", `${cardDrop.toFixed(2)}%`);
    openingRig.style.setProperty("--card-scale", cardScale.toFixed(3));

    if (openEnvelopeBtn) {
      openEnvelopeBtn.style.pointerEvents = p > 0.22 ? "none" : "auto";
    }

    // Hero heading floats upward and fades out cleanly as the letter rises into that space
    if (heroHeading) {
      const headY = mapRange(p, 0.18, 0.65, 0, -34, easeOutCubic);
      const headScale = mapRange(p, 0.18, 0.65, 1, 0.92, easeOutCubic);
      const headOp = mapRange(p, 0.18, 0.58, 1, 0);
      heroHeading.style.setProperty("--heading-y", `${headY.toFixed(1)}px`);
      heroHeading.style.setProperty("--heading-scale", headScale.toFixed(3));
      heroHeading.style.setProperty("--heading-opacity", headOp.toFixed(3));
    }

    if (openingPrompt) {
      openingPrompt.style.setProperty("--prompt-opacity", mapRange(p, 0.02, 0.2, 1, 0).toFixed(3));
    }

    if (heroTulip) {
      heroTulip.style.setProperty("--tulip-y", `${(p * 34).toFixed(1)}px`);
    }

    petals.forEach((petal, idx) => {
      const speed = (idx % 2 === 0 ? -1 : 1) * (28 + idx * 14);
      petal.style.setProperty("--petal-y", `${(p * speed).toFixed(1)}px`);
      petal.style.setProperty("--petal-r", `${(20 + idx * 25 + p * 65).toFixed(1)}deg`);
    });
  }

  function renderClosingStage(p) {
    if (!closingRig) return;

    const isCompact = (window.innerWidth || 1024) <= 560;
    const startRigShift = isCompact ? 32 : 25;

    // 1. Keepsake card glides smoothly from 100% clear (0%) back down inside pocket (106%)
    const cardDrop = mapRange(p, 0.06, 0.50, 0, 106, easeInOutCubic);
    const cardScale = mapRange(p, 0.06, 0.50, 1.02, 0.96, easeInOutCubic);
    const rigShiftY = mapRange(p, 0.16, 0.78, startRigShift, 0, easeInOutCubic);
    const rigRot = mapRange(p, 0.45, 0.88, 0, -1.0, easeOutCubic);

    // 2. Top flap folds down 180° -> 0°
    const backDeg = mapRange(p, 0.44, 0.67, 0, -89.5, easeInOutCubic);
    const backOp = p <= 0.67 ? 1 : 0;
    const frontDeg = mapRange(p, 0.67, 0.89, 89.5, 0, easeOutCubic);
    const frontOp = p > 0.67 ? 1 : 0;

    // 3. Crimson botanical wax seal stamps back onto the closed flap
    const sealOp = mapRange(p, 0.82, 0.97, 0, 1);
    const sealScale = mapRange(p, 0.82, 0.97, 1.24, 1, easeOutCubic);
    const sealY = mapRange(p, 0.82, 0.97, -18, 0, easeOutCubic);
    const sealRot = mapRange(p, 0.82, 0.97, -9, 0, easeOutCubic);

    closingRig.style.setProperty("--card-drop", `${cardDrop.toFixed(2)}%`);
    closingRig.style.setProperty("--card-scale", cardScale.toFixed(3));
    closingRig.style.setProperty("--rig-shift-y", `${rigShiftY.toFixed(2)}%`);
    closingRig.style.setProperty("--rig-rot", `${rigRot.toFixed(2)}deg`);
    closingRig.style.setProperty("--flap-back-deg", `${backDeg.toFixed(2)}deg`);
    closingRig.style.setProperty("--flap-back-opacity", String(backOp));
    closingRig.style.setProperty("--flap-front-deg", `${frontDeg.toFixed(2)}deg`);
    closingRig.style.setProperty("--flap-front-opacity", String(frontOp));
    closingRig.style.setProperty("--seal-opacity", sealOp.toFixed(3));
    closingRig.style.setProperty("--seal-scale", sealScale.toFixed(3));
    closingRig.style.setProperty("--seal-y", `${sealY.toFixed(1)}px`);
    closingRig.style.setProperty("--seal-rot", `${sealRot.toFixed(1)}deg`);

    if (closingHeading) {
      const headY = mapRange(p, 0.38, 0.82, -28, 0, easeOutCubic);
      const headOp = mapRange(p, 0.38, 0.78, 0, 1);
      closingHeading.style.setProperty("--heading-y", `${headY.toFixed(1)}px`);
      closingHeading.style.setProperty("--heading-opacity", headOp.toFixed(3));
    }

    if (closingTulip) {
      closingTulip.style.setProperty("--tulip-y", `${((1 - p) * 28).toFixed(1)}px`);
    }
  }

  function renderScrollExtras() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 1;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const pageProgress = clamp01(window.scrollY / docHeight);

    if (scrollProgressBar) {
      scrollProgressBar.style.transform = `scaleX(${pageProgress.toFixed(4)})`;
    }

    // Golden Timeline Thread & Diamond Milestones
    if (timelineStage && timelineFill) {
      const rect = timelineStage.getBoundingClientRect();
      const triggerY = vh * 0.64;
      const tlProg = clamp01((triggerY - rect.top) / Math.max(1, rect.height));
      timelineFill.style.transform = `scaleY(${tlProg.toFixed(4)})`;

      timelineNodes.forEach((node) => {
        const nRect = node.getBoundingClientRect();
        node.classList.toggle("is-lit", nRect.top + 36 <= triggerY);
      });
    }

    if (reducedMotionQuery.matches) return;

    // Subtle Editorial Window Photo Parallax
    parallaxPhotos.forEach((img) => {
      const factor = parseFloat(img.getAttribute("data-photo-parallax") || "0.14");
      const rect = img.parentElement.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shift = Math.max(-28, Math.min(28, -centerOffset * factor * 160));
      img.style.setProperty("--photo-y", `${shift.toFixed(1)}px`);
    });

    parallaxCards.forEach((card) => {
      if (!card.classList.contains("is-visible")) return;
      const factor = parseFloat(card.getAttribute("data-parallax") || "0");
      const rect = card.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shift = Math.max(-18, Math.min(18, centerOffset * factor * 180));
      card.style.setProperty("--parallax-offset", `${shift.toFixed(1)}px`);
    });
  }

  // Silky Inertial Scroll Loop (60/120fps with auto-sleep at rest)
  let smoothOpen = getStickyTrackProgress(openingTrack);
  let smoothClose = getStickyTrackProgress(closingTrack);
  let rafId = null;

  function tickScrollChoreography() {
    const targetOpen = getStickyTrackProgress(openingTrack);
    const targetClose = getStickyTrackProgress(closingTrack);
    const damping = reducedMotionQuery.matches ? 1 : 0.22;

    smoothOpen += (targetOpen - smoothOpen) * damping;
    smoothClose += (targetClose - smoothClose) * damping;

    if (Math.abs(targetOpen - smoothOpen) < 0.0007) smoothOpen = targetOpen;
    if (Math.abs(targetClose - smoothClose) < 0.0007) smoothClose = targetClose;

    renderOpeningStage(smoothOpen);
    renderClosingStage(smoothClose);
    renderScrollExtras();

    if (smoothOpen !== targetOpen || smoothClose !== targetClose) {
      rafId = window.requestAnimationFrame(tickScrollChoreography);
    } else {
      rafId = null;
    }
  }

  function requestChoreographyTick() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tickScrollChoreography);
    }
  }

  window.addEventListener("scroll", requestChoreographyTick, { passive: true });
  window.addEventListener("resize", requestChoreographyTick, { passive: true });
  window.addEventListener("orientationchange", requestChoreographyTick, { passive: true });

  // Tap-to-Open Wax Seal & Replay-from-Top Actions
  if (openEnvelopeBtn && openingTrack) {
    openEnvelopeBtn.addEventListener("click", () => {
      const vh = window.innerHeight || 700;
      const targetTop = openingTrack.offsetTop + Math.max(0, openingTrack.offsetHeight - vh * 0.96);
      window.scrollTo({
        top: targetTop,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth"
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth"
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Staggered Scroll Entry Reveals
     -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal-item");
  if ("IntersectionObserver" in window && !reducedMotionQuery.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Boot
  applyLanguage(currentLang, false);
  renderOpeningStage(smoothOpen);
  renderClosingStage(smoothClose);
  renderScrollExtras();
  tryStartAudio();
})();
