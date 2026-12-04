/* ==========================================================================
   Youssef & Rania — Interactive Wedding Invitation Logic
   - Trilingual Switcher: English (EN) · Français (FR) · العربية (AR + RTL)
   - Continuous Background Marriage Song with Autoplay + Gesture Unlock + Mute
   - Live Countdown Timer
   - Scroll-Driven Opening & Closing Envelope Fallback + Smooth Reveals
   ========================================================================== */

(() => {
  "use strict";

  // Target wedding date (derived from Canva countdown: Sunday, Dec 20, 2026 at 7:00 PM UTC+1)
  const WEDDING_DATE_ISO = "2026-12-20T19:00:00+01:00";
  const LANG_ORDER = ["en", "fr", "ar"];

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
      coupleNames: "Youssef & Rania",
      areGettingMarried: "Are getting married",
      openEnvelopeAria: "Open invitation envelope",
      scrollToOpen: "Scroll or tap envelope to open",
      cardLine1: "You are invited",
      cardLine2: "to the wedding",
      cardLine3: "of",
      clickToPlay: "click to play",
      nowPlaying: "playing · tap to mute",
      vinylAria: "Toggle wedding song playback",
      theDetails: "The details",
      clickHereDetails: "click here!",
      polaroidAlt: "Sunset floral wedding arch overlooking misty green hills",
      loveWord: "love",
      weddingDateLabel: "Sunday · December 20, 2026",
      countdownAria: "Countdown to the wedding",
      days: "DAYS",
      hours: "HOURS",
      minutes: "MINUTES",
      seconds: "SECONDS",
      timelessQuote: "Where special moments become timeless memories....",
      detailsHeading: "The Wedding Celebration",
      detailsSubheading: "Join us for an unforgettable evening",
      dinnerTitle: "Dinner – 7:00 PM",
      dinnerDesc: "Warm welcome & festive wedding dinner",
      contractTitle: "Marriage Contract – 9:00 PM",
      contractDesc: "Sacred vows & official signing ceremony",
      receptionTitle: "Wedding Reception",
      receptionDesc: "Music, joy & celebration into the night",
      venueTitle: "Wedding Venue",
      venueName: "Salle des Fêtes Militaire, Denden",
      venueHint: "Tap the minimap to open directions in Google Maps",
      openGoogleMaps: "Open in Google Maps",
      minimapAlt: "Minimap of Salle des Fêtes Militaire in Denden — open in Google Maps",
      sealEnvelopeCue: "Scroll down to seal your invitation ↓",
      closingSubtitle: "We can’t wait to celebrate with you",
      closingCardLine1: "Save the Date",
      closingCardLine2: "December 20 · 7:00 PM",
      sealedWithLove: "Sealed with love · Back to top",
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
      coupleNames: "Youssef & Rania",
      areGettingMarried: "Vont se marier",
      openEnvelopeAria: "Ouvrir l’enveloppe d’invitation",
      scrollToOpen: "Faites défiler ou appuyez pour ouvrir",
      cardLine1: "Vous êtes invités",
      cardLine2: "au mariage",
      cardLine3: "de",
      clickToPlay: "cliquer pour écouter",
      nowPlaying: "en lecture · couper",
      vinylAria: "Activer ou couper la chanson de mariage",
      theDetails: "Les détails",
      clickHereDetails: "cliquez ici !",
      polaroidAlt: "Arche florale de mariage au coucher du soleil",
      loveWord: "amour",
      weddingDateLabel: "Dimanche · 20 Décembre 2026",
      countdownAria: "Compte à rebours avant le mariage",
      days: "JOURS",
      hours: "HEURES",
      minutes: "MINUTES",
      seconds: "SECONDES",
      timelessQuote: "Là où les instants précieux deviennent des souvenirs éternels…",
      detailsHeading: "Programme de la Soirée",
      detailsSubheading: "Partagez avec nous une soirée inoubliable",
      dinnerTitle: "Dîner – 19h00",
      dinnerDesc: "Accueil chaleureux & dîner de mariage",
      contractTitle: "Contrat de Mariage – 21h00",
      contractDesc: "Échange des vœux & cérémonie officielle",
      receptionTitle: "Réception de Mariage",
      receptionDesc: "Musique, joie & célébration toute la soirée",
      venueTitle: "Lieu de Réception",
      venueName: "Salle des Fêtes Militaire, Denden",
      venueHint: "Appuyez sur la mini-carte pour ouvrir l’itinéraire Google Maps",
      openGoogleMaps: "Ouvrir dans Google Maps",
      minimapAlt: "Mini-carte de la Salle des Fêtes Militaire à Denden — ouvrir Google Maps",
      sealEnvelopeCue: "Faites défiler pour refermer l’enveloppe ↓",
      closingSubtitle: "Nous avons hâte de célébrer ce jour avec vous",
      closingCardLine1: "Retenez la Date",
      closingCardLine2: "20 Décembre · 19h00",
      sealedWithLove: "Scellé avec amour · Retour en haut",
      announcedLang: "Langue changée en Français"
    },

    ar: {
      code: "ع",
      dir: "rtl",
      pageTitle: "يوسف و رانيا — دعوة زفاف",
      skipToContent: "الانتقال إلى الدعوة",
      controlsRegion: "أدوات اللغة والموسيقى",
      langBtnLabel: "ع — تغيير اللغة إلى English",
      muteMusic: "كتم موسيقى الزفاف",
      unmuteMusic: "تشغيل موسيقى الزفاف",
      coupleNames: "يوسف و رانيا",
      areGettingMarried: "يحتفلان بزفافهما",
      openEnvelopeAria: "فتح ظرف الدعوة",
      scrollToOpen: "مرّر للأسفل أو اضغط لفتح الدعوة",
      cardLine1: "يسرّنا دعوتكم",
      cardLine2: "لحضور حفل زفاف",
      cardLine3: "العروسين",
      clickToPlay: "اضغط للتشغيل",
      nowPlaying: "قيد التشغيل · كتم",
      vinylAria: "تشغيل أو كتم أغنية الزفاف",
      theDetails: "التفاصيل",
      clickHereDetails: "اضغط هنا!",
      polaroidAlt: "قوس زهور الزفاف عند الغروب فوق التلال الخضراء",
      loveWord: "محبّة",
      weddingDateLabel: "الأحد · ٢٠ ديسمبر ٢٠٢٦",
      countdownAria: "العد التنازلي لموعد الزفاف",
      days: "أيام",
      hours: "ساعات",
      minutes: "دقائق",
      seconds: "ثواني",
      timelessQuote: "حيث تتحوّل اللحظات الجميلة إلى ذكريات خالدة...",
      detailsHeading: "برنامج وتفاصيل الحفل",
      detailsSubheading: "تكتمل فرحتنا بحضوركم وتشريفكم",
      dinnerTitle: "وجبة العشاء – 7:00 مساءً",
      dinnerDesc: "استقبال الضيوف ومأدبة العشاء الفاخرة",
      contractTitle: "عقد القران – 9:00 مساءً",
      contractDesc: "مراسم عقد القران المبارك",
      receptionTitle: "حفل الزفاف والسهرة",
      receptionDesc: "أجواء الفرح والموسيقى والاحتفال",
      venueTitle: "مكان الحفل",
      venueName: "قاعة الأفراح العسكرية، الدندان",
      venueHint: "اضغط على الخريطة المصغّرة لفتح الموقع في خرائط Google",
      openGoogleMaps: "فتح في خرائط Google",
      minimapAlt: "خريطة قاعة الأفراح العسكرية بالدندان — اضغط لفتح خرائط Google",
      sealEnvelopeCue: "مرّر للأسفل لإغلاق ظرف الدعوة ↓",
      closingSubtitle: "بانتظار تشريفكم ومشاركتنا فرحة العمر",
      closingCardLine1: "موعدنا معكم",
      closingCardLine2: "٢٠ ديسمبر · 7:00 مساءً",
      sealedWithLove: "خُتمت بكل محبّة · العودة للأعلى",
      announcedLang: "تم تغيير اللغة إلى العربية"
    }
  };

  // DOM References
  const htmlEl = document.documentElement;
  const audioEl = document.getElementById("wedding-audio");
  const langToggleBtn = document.getElementById("lang-toggle");
  const langCodeEl = document.getElementById("lang-code");
  const langDots = document.querySelectorAll("[data-lang-dot]");
  const musicToggleBtn = document.getElementById("music-toggle");
  const vinylBtn = document.getElementById("vinyl-play-btn");
  const vinylArcText = document.querySelector('[data-i18n="clickToPlay"]');
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const backToTopBtn = document.getElementById("back-to-top-btn");
  const announcerEl = document.getElementById("sr-announcer");

  let currentLang = detectInitialLanguage();
  let isUserMuted = false;
  let isAudioPlaying = false;

  /* --------------------------------------------------------------------------
     1. Language Detection & Trilingual Switching (EN / FR / AR)
     -------------------------------------------------------------------------- */
  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = (params.get("lang") || "").toLowerCase();
    if (LANG_ORDER.includes(queryLang)) return queryLang;

    try {
      const saved = localStorage.getItem("wedding_lang");
      if (saved && LANG_ORDER.includes(saved)) return saved;
    } catch (_) {
      // Ignore storage errors in private browsing
    }

    const browserLang = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (LANG_ORDER.includes(browserLang)) return browserLang;
    return "en";
  }

  function applyLanguage(lang, announce = false) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang;

    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", dict.dir);
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "clickToPlay") {
        el.textContent = (isAudioPlaying && !isUserMuted) ? dict.nowPlaying : dict.clickToPlay;
      } else if (dict[key]) {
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
     2. Continuous Background Marriage Song & Mute Controls
     -------------------------------------------------------------------------- */
  function syncMusicControlsUI() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const active = isAudioPlaying && !isUserMuted;

    if (musicToggleBtn) {
      musicToggleBtn.classList.toggle("is-muted", !active);
      musicToggleBtn.classList.toggle("is-playing", active);
      musicToggleBtn.setAttribute("aria-label", active ? dict.muteMusic : dict.unmuteMusic);
    }

    if (vinylBtn) {
      vinylBtn.classList.toggle("is-spinning", active);
    }

    if (vinylArcText) {
      vinylArcText.textContent = active ? dict.nowPlaying : dict.clickToPlay;
    }
  }

  async function tryStartAudio() {
    if (!audioEl || isUserMuted) return;
    audioEl.volume = 0.55;
    try {
      await audioEl.play();
      isAudioPlaying = true;
      syncMusicControlsUI();
      removeUnlockListeners();
    } catch (_) {
      // Browser blocked ungestured autoplay; keep listeners ready for first tap/click/key
      isAudioPlaying = false;
      syncMusicControlsUI();
    }
  }

  function toggleMusicMute(event) {
    if (event) event.stopPropagation();
    if (!audioEl) return;

    if (isAudioPlaying && !isUserMuted && !audioEl.paused) {
      isUserMuted = true;
      audioEl.muted = true;
      audioEl.pause();
      isAudioPlaying = false;
      removeUnlockListeners();
    } else {
      isUserMuted = false;
      audioEl.muted = false;
      audioEl.volume = 0.55;
      audioEl.play().then(() => {
        isAudioPlaying = true;
        syncMusicControlsUI();
      }).catch(() => {
        isAudioPlaying = false;
        syncMusicControlsUI();
      });
    }
    syncMusicControlsUI();
  }

  const unlockEvents = ["pointerdown", "touchstart", "keydown", "click"];
  function handleFirstInteraction() {
    if (!isUserMuted && (!isAudioPlaying || (audioEl && audioEl.paused))) {
      tryStartAudio();
    } else {
      removeUnlockListeners();
    }
  }

  function removeUnlockListeners() {
    unlockEvents.forEach((evt) => {
      window.removeEventListener(evt, handleFirstInteraction, { capture: true });
    });
  }

  unlockEvents.forEach((evt) => {
    window.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
  });

  if (musicToggleBtn) musicToggleBtn.addEventListener("click", toggleMusicMute);
  if (vinylBtn) vinylBtn.addEventListener("click", toggleMusicMute);

  // Resume smoothly if tab returns to foreground while unmuted
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !isUserMuted && audioEl && audioEl.paused) {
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
     4. Envelope Tap Actions & Scroll-Driven Fallback
     -------------------------------------------------------------------------- */
  const openingTrack = document.getElementById("opening-track");
  const closingTrack = document.getElementById("closing-track");
  const openingRig = document.querySelector("#opening-envelope .envelope-rig");
  const closingRig = document.querySelector("#closing-envelope .envelope-rig");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (openEnvelopeBtn && openingTrack) {
    openEnvelopeBtn.addEventListener("click", () => {
      const targetScroll = openingTrack.offsetTop + Math.max(0, openingTrack.offsetHeight - window.innerHeight * 0.92);
      window.scrollTo({
        top: targetScroll,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  // Fallback for browsers without native CSS Scroll-Driven Animations (`animation-timeline` + `animation-range`)
  const supportsNativeScrollTimeline =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

  function clamp01(val) {
    return Math.min(1, Math.max(0, val));
  }

  function mapRange(p, inMin, inMax, outMin, outMax) {
    const t = clamp01((p - inMin) / (inMax - inMin));
    return outMin + t * (outMax - outMin);
  }

  function getStickyProgress(trackEl) {
    if (!trackEl) return 0;
    const rect = trackEl.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    return clamp01(-rect.top / scrollable);
  }

  function applyOpeningFallback(p) {
    if (!openingRig) return;
    const sealOp = mapRange(p, 0.06, 0.24, 1, 0);
    const sealScale = mapRange(p, 0.06, 0.24, 1, 1.14);
    const sealY = mapRange(p, 0.06, 0.24, 0, -16);

    const frontDeg = mapRange(p, 0.12, 0.45, 0, 89.5);
    const frontOp = p <= 0.45 ? 1 : 0;

    const backDeg = mapRange(p, 0.45, 0.74, -89.5, 0);
    const backOp = p > 0.45 ? 1 : 0;

    const cardY = mapRange(p, 0.46, 0.92, 8, -52);

    openingRig.style.setProperty("--seal-opacity", sealOp.toFixed(3));
    openingRig.style.setProperty("--seal-scale", sealScale.toFixed(3));
    openingRig.style.setProperty("--seal-y", `${sealY.toFixed(1)}px`);
    openingRig.style.setProperty("--flap-front-deg", `${frontDeg.toFixed(2)}deg`);
    openingRig.style.setProperty("--flap-front-opacity", String(frontOp));
    openingRig.style.setProperty("--flap-back-deg", `${backDeg.toFixed(2)}deg`);
    openingRig.style.setProperty("--flap-back-opacity", String(backOp));
    openingRig.style.setProperty("--card-shift-y", `${cardY.toFixed(2)}%`);
  }

  function applyClosingFallback(p) {
    if (!closingRig) return;
    const cardY = mapRange(p, 0.10, 0.50, -52, 8);
    const backDeg = mapRange(p, 0.42, 0.66, 0, -89.5);
    const backOp = p <= 0.66 ? 1 : 0;

    const frontDeg = mapRange(p, 0.66, 0.88, 89.5, 0);
    const frontOp = p > 0.66 ? 1 : 0;

    const sealOp = mapRange(p, 0.80, 0.96, 0, 1);
    const sealScale = mapRange(p, 0.80, 0.96, 1.16, 1);
    const sealY = mapRange(p, 0.80, 0.96, -14, 0);

    closingRig.style.setProperty("--card-shift-y", `${cardY.toFixed(2)}%`);
    closingRig.style.setProperty("--flap-back-deg", `${backDeg.toFixed(2)}deg`);
    closingRig.style.setProperty("--flap-back-opacity", String(backOp));
    closingRig.style.setProperty("--flap-front-deg", `${frontDeg.toFixed(2)}deg`);
    closingRig.style.setProperty("--flap-front-opacity", String(frontOp));
    closingRig.style.setProperty("--seal-opacity", sealOp.toFixed(3));
    closingRig.style.setProperty("--seal-scale", sealScale.toFixed(3));
    closingRig.style.setProperty("--seal-y", `${sealY.toFixed(1)}px`);
  }

  if (!supportsNativeScrollTimeline && !prefersReducedMotion.matches) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        applyOpeningFallback(getStickyProgress(openingTrack));
        applyClosingFallback(getStickyProgress(closingTrack));
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
     5. Gentle Entry Reveals via IntersectionObserver
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Initialize language & start background music
  applyLanguage(currentLang, false);
  tryStartAudio();
})();
