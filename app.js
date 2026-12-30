(function () {
  "use strict";

  const RELEASES_API = "https://api.github.com/repos/Sounder-Music-Player/Sounder/releases/latest";
  const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029VbEB6ebADTONSADQrN0E";

  const I18N = {
    en: {
      page_title: "Sounder - It’s Your Music.",
      page_desc: "Stream online, download for offline playback, and play your local music library on Android. Free, open source, zero ads, and zero trackers.",
      skip: "Skip to content",
      brand_home: "Sounder home",
      nav_primary: "Primary",
      nav_project: "Project",
      nav_controls: "Controls",
      nav_features: "Features",
      nav_download: "Download",
      lang_label: "Language",
      theme_to_light: "Switch to light theme",
      theme_to_dark: "Switch to dark theme",
      hero_title: "It’s Your Music.",
      hero_subtitle: "Stream online, save tracks for offline listening, and play your local files in one Android player. Free, open source, zero ads.",
      hero_mobile_meta: "Android\u00A07.0+, GPLv3",
      menu_open: "Open navigation menu",
      menu_close: "Close navigation menu",
      menu_dialog_label: "Navigation menu",
      actionbar_label: "Quick download",
      cta_download: "Download Sounder",
      hero_source: "Source on GitHub",
      meta_for: "for Android\u00A07.0+, free and GPLv3.",
      release_notes: "Release notes",
      copy_sha_short: "Copy SHA-256",
      copy_sha_long: "Copy SHA-256 Checksum",
      copy_sha_aria: "Copy APK SHA-256 checksum",
      copied_short: "Copied",
      copied_long: "SHA-256 Copied",
      toast_copied: "SHA-256 checksum copied",
      toast_downloading: "Downloading Sounder {tag}\u2026",
      copy_fail: "Select the checksum below to copy.",
      tabs_label: "App screens",
      tab_now_playing: "Now Playing",
      tab_home: "Home Feed",
      tab_library: "Library",
      tab_search: "Search",
      preview_theme_label: "Preview theme",
      controls_title: "Fits right in, day and night.",
      controls_body: "Skip, pause, or scrub without unlocking your phone. Sounder blends into your lock screen and notification shade, matching your Night or Day theme.",
      ctrl_pt1_title: "Lock screen playback",
      ctrl_pt1_body: "Pause, skip, or jump back from your lock screen in a single tap.",
      ctrl_pt2_title: "Expanded notification player",
      ctrl_pt2_body: "Scrub the timeline, toggle repeat or shuffle, and switch audio output from the notification shade.",
      ctrl_pt3_title: "Adaptive Night & Day",
      ctrl_pt3_body: "Follows your Android theme, or switch styles right here to preview.",
      theme_night: "Night",
      theme_day: "Day",
      alt_media_expanded: "Sounder expanded system media player controls",
      lbl_media_expanded: "Notification shade",
      alt_media_compact: "Sounder compact system media player controls",
      lbl_media_compact: "Lock screen",
      features_title: "Built for every part of your day.",
      features_body: "One library for what you stream, what you save offline, and the audio files already on your phone.",
      alt_feat_search: "Sounder Search screen showing search bar, recent artists, and genre exploration tiles",
      feat_search_title: "Find any song in seconds",
      feat_search_body: "Instant suggestions as you type, quick mood filters, genre browsing, and recent artists right where you left off.",
      alt_feat_library: "Sounder Library screen showing category tabs, monthly listening insight, and track rows",
      feat_library_title: "Your whole collection, organized",
      feat_library_body: "Local tracks, offline downloads, playlists, and your monthly listening recap, all ready the moment you open the app.",
      feat_grid_1_title: "Gapless, balanced audio",
      feat_grid_1_body: "Hear albums flow without gaps, with ReplayGain volume leveling plus speed and pitch control.",
      feat_grid_2_title: "Live synced lyrics",
      feat_grid_2_body: "Follow every line in real time as songs play, with quick timing nudges whenever a track runs slightly ahead or behind.",
      feat_grid_3_title: "Keep listening offline",
      feat_grid_3_body: "Download songs or full playlists in the background so your music keeps playing on flights, subways, or road trips.",
      feat_grid_4_title: "Built for Android Auto and 61 languages",
      feat_grid_4_body: "Includes home screen widgets, Android Auto support, and 61 languages. Free forever under GPLv3, with zero ads or tracking.",
      dl_title: "Download the latest release",
      dl_body: "Direct signed APK from GitHub Releases. Once installed, Sounder checks for new updates on its own.",
      lbl_version: "Version",
      lbl_platform: "Platform",
      lbl_file: "File",
      lbl_size: "Size",
      lbl_published: "Published",
      install_summary: "How to install on Android",
      install_step_1: "Download the signed APK above.",
      install_step_2: "Open it from your browser or Downloads folder, and allow installation if Android asks.",
      install_step_3: "Install, open Sounder, and pick your local music folders if you want to include them.",
      dl_notes_link: "View release notes & all builds",
      api_ok: "Up to date with GitHub Releases ({tag}).",
      api_err: "Could not refresh release info. Link points to the latest verified APK.",
      wa_download_link: "Updates on WhatsApp (ES)",
      wa_qr_open_aria: "Show WhatsApp Channel QR code",
      wa_modal_subtitle: "WhatsApp Channel · Spanish",
      wa_modal_desc: "Scan with your phone to follow new releases and updates. Posts are in Spanish.",
      wa_modal_qr_alt: "QR code for the Sounder WhatsApp Channel",
      wa_modal_cta: "Open in WhatsApp",
      wa_modal_copy: "Copy channel link",
      wa_toast_copied: "Channel link copied",
      wa_copy_fail: "Could not copy link. Use Open in WhatsApp instead.",
      support_title: "Keep Sounder independent",
      support_body: "Sounder is built and maintained independently, free and open source. If it has earned a spot on your phone, a small tip helps keep new releases coming.",
      support_kofi: "Support on Ko\u2011fi",
      support_paypal: "Donate with PayPal",
      support_note: "Every contribution goes directly toward new releases and maintenance.",
      footer_copy: "Licensed under GNU GPLv3. Originally forked from <a href=\"https://github.com/OxygenCobalt/Auxio\" rel=\"noopener\">Auxio</a> (Alexander Capehart / OxygenCobalt). Sounder enhancements Copyright &copy; 2026 Sounder Project (<span translate=\"no\">nov0caina</span>).",
      foot_org: "Organization",
      foot_source: "Source Code",
      foot_releases: "Releases",
      foot_discussions: "Discussions",
      foot_whatsapp: "WhatsApp Channel (ES)",
      foot_security: "Security",
      foot_contact: "Contact",
      zoom_hero_aria: "Enlarge current app screenshot",
      zoom_search_aria: "Enlarge Search screen screenshot",
      zoom_library_aria: "Enlarge Library screen screenshot",
      lightbox_close: "Close preview",
      alt_screen_now_playing: "Sounder Now Playing screen with Ambient Artwork Glow",
      alt_screen_home: "Sounder Home Feed screen showing spotlight and quick picks",
      alt_screen_library: "Sounder Library screen showing songs, playlists, albums, and mini-player",
      alt_screen_search: "Sounder Search screen with recent artists and genre cards"
    },
    es: {
      page_title: "Sounder - Es tu música.",
      page_desc: "Escucha música en línea, descarga para reproducir sin conexión y disfruta tu biblioteca local en Android. Gratis, de código abierto, sin anuncios ni rastreadores.",
      skip: "Saltar al contenido",
      brand_home: "Inicio de Sounder",
      nav_primary: "Principal",
      nav_project: "Proyecto",
      nav_controls: "Controles",
      nav_features: "Funciones",
      nav_download: "Descargar",
      lang_label: "Idioma",
      theme_to_light: "Cambiar a modo claro",
      theme_to_dark: "Cambiar a modo oscuro",
      hero_title: "Es tu música.",
      hero_subtitle: "Escucha en línea, guarda música sin conexión y reproduce tus archivos locales en un solo reproductor para Android. Gratis, abierto y sin anuncios.",
      hero_mobile_meta: "Android\u00A07.0+, GPLv3",
      menu_open: "Abrir menú de navegación",
      menu_close: "Cerrar menú de navegación",
      menu_dialog_label: "Menú de navegación",
      actionbar_label: "Descarga rápida",
      cta_download: "Descargar Sounder",
      hero_source: "Código en GitHub",
      meta_for: "para Android\u00A07.0+, gratis y GPLv3.",
      release_notes: "Notas de la versión",
      copy_sha_short: "Copiar SHA-256",
      copy_sha_long: "Copiar checksum SHA-256",
      copy_sha_aria: "Copiar checksum SHA-256 del APK",
      copied_short: "Copiado",
      copied_long: "SHA-256 copiado",
      toast_copied: "Checksum SHA-256 copiado",
      toast_downloading: "Descargando Sounder {tag}\u2026",
      copy_fail: "Selecciona el checksum abajo para copiarlo.",
      tabs_label: "Pantallas de la app",
      tab_now_playing: "Reproduciendo",
      tab_home: "Inicio",
      tab_library: "Tu Biblioteca",
      tab_search: "Buscar",
      preview_theme_label: "Vista previa del tema",
      controls_title: "Se adapta a ti, de día y de noche.",
      controls_body: "Pausa, cambia de canción o adelanta sin abrir la app. Sounder se integra en tu pantalla de bloqueo y notificaciones siguiendo tu modo Noche o Día.",
      ctrl_pt1_title: "Desde la pantalla de bloqueo",
      ctrl_pt1_body: "Pausa, salta o regresa a la canción anterior desde la pantalla de bloqueo con un toque.",
      ctrl_pt2_title: "Reproductor completo en notificaciones",
      ctrl_pt2_body: "Mueve la barra de progreso, activa repetir o aleatorio y cambia la salida de audio desde las notificaciones.",
      ctrl_pt3_title: "Modos Noche y Día automáticos",
      ctrl_pt3_body: "Sigue el tema de tu teléfono, o cámbialo aquí mismo para probar ambos.",
      theme_night: "Noche",
      theme_day: "Día",
      alt_media_expanded: "Controles expandidos del reproductor multimedia en Sounder",
      lbl_media_expanded: "Barra de notificaciones",
      alt_media_compact: "Controles compactos del reproductor multimedia en Sounder",
      lbl_media_compact: "Pantalla de bloqueo",
      features_title: "Pensado para acompañarte en tu día a día.",
      features_body: "Una sola biblioteca para lo que escuchas en línea, lo que guardas sin conexión y los archivos que ya tienes en tu teléfono.",
      alt_feat_search: "Pantalla Buscar de Sounder con barra de búsqueda, artistas recientes y géneros",
      feat_search_title: "Encuentra cualquier canción al instante",
      feat_search_body: "Sugerencias mientras escribes, filtros por momento, exploración por géneros y tus artistas recientes siempre a la mano.",
      alt_feat_library: "Pantalla Tu Biblioteca de Sounder con pestañas, resumen mensual y canciones",
      feat_library_title: "Toda tu colección, en un solo sitio",
      feat_library_body: "Canciones locales, descargas, playlists y tu resumen mensual de escucha, listos apenas abres la app.",
      feat_grid_1_title: "Audio continuo y equilibrado",
      feat_grid_1_body: "Escucha tus álbumes sin cortes entre canciones, con volumen equilibrado y control de velocidad y tono.",
      feat_grid_2_title: "Letras sincronizadas en vivo",
      feat_grid_2_body: "Sigue cada verso en tiempo real mientras suena la canción, con ajuste rápido si alguna letra va adelantada o atrasada.",
      feat_grid_3_title: "Sigue escuchando sin señal",
      feat_grid_3_body: "Descarga canciones o playlists completas en segundo plano para seguir escuchando en vuelos, el metro o carretera.",
      feat_grid_4_title: "En tu auto y en 61 idiomas",
      feat_grid_4_body: "Incluye widgets de inicio, soporte para Android Auto y 61 idiomas. Gratis bajo GPLv3, sin anuncios ni rastreadores.",
      dl_title: "Descarga la última versión",
      dl_body: "APK firmado directamente desde GitHub Releases. Una vez instalado, Sounder busca nuevas versiones por su cuenta.",
      lbl_version: "Versión",
      lbl_platform: "Plataforma",
      lbl_file: "Archivo",
      lbl_size: "Tamaño",
      lbl_published: "Publicado",
      install_summary: "Cómo instalar en Android",
      install_step_1: "Descarga el archivo APK firmado arriba.",
      install_step_2: "Ábrelo desde tu navegador o carpeta de Descargas y permite la instalación si Android lo solicita.",
      install_step_3: "Instala, abre Sounder y elige tus carpetas de música local si quieres sumarlas.",
      dl_notes_link: "Ver notas de la versión y compilaciones",
      api_ok: "Al día con GitHub Releases ({tag}).",
      api_err: "No se pudo actualizar la información. El enlace apunta al último APK verificado.",
      wa_download_link: "Novedades en WhatsApp",
      wa_qr_open_aria: "Mostrar código QR del canal de WhatsApp",
      wa_modal_subtitle: "Canal de WhatsApp",
      wa_modal_desc: "Escanea con tu teléfono para seguir nuevas versiones y mejoras.",
      wa_modal_qr_alt: "Código QR del canal de WhatsApp de Sounder",
      wa_modal_cta: "Abrir en WhatsApp",
      wa_modal_copy: "Copiar enlace",
      wa_toast_copied: "Enlace del canal copiado",
      wa_copy_fail: "No se pudo copiar el enlace. Usa Abrir en WhatsApp.",
      support_title: "Mantén Sounder independiente",
      support_body: "Sounder es gratis, abierto y se mantiene de forma independiente. Si ya se ganó un lugar en tu teléfono, un pequeño aporte ayuda a que sigan llegando mejoras.",
      support_kofi: "Apoyar en Ko\u2011fi",
      support_paypal: "Donar con PayPal",
      support_note: "Cada aporte se destina directamente a nuevas versiones y mantenimiento.",
      footer_copy: "Licenciado bajo GNU GPLv3. Derivado originalmente de <a href=\"https://github.com/OxygenCobalt/Auxio\" rel=\"noopener\">Auxio</a> (Alexander Capehart / OxygenCobalt). Mejoras de Sounder Copyright &copy; 2026 Sounder Project (<span translate=\"no\">nov0caina</span>).",
      foot_org: "Organización",
      foot_source: "Código fuente",
      foot_releases: "Versiones",
      foot_discussions: "Discusiones",
      foot_whatsapp: "Canal de WhatsApp",
      foot_security: "Seguridad",
      foot_contact: "Contacto",
      zoom_hero_aria: "Ampliar captura actual de la app",
      zoom_search_aria: "Ampliar captura de la pantalla Buscar",
      zoom_library_aria: "Ampliar captura de la pantalla Tu Biblioteca",
      lightbox_close: "Cerrar vista previa",
      alt_screen_now_playing: "Pantalla Reproduciendo de Sounder con Ambient Artwork Glow",
      alt_screen_home: "Pantalla Inicio de Sounder con destacados y recomendaciones rápidas",
      alt_screen_library: "Pantalla Tu Biblioteca de Sounder con canciones, playlists, álbumes y mini-reproductor",
      alt_screen_search: "Pantalla Buscar de Sounder con artistas recientes y tarjetas de género"
    }
  };

  const SCREEN_ORDER = ["now-playing", "home-feed", "library", "search"];

  const SCREENS = {
    "now-playing": {
      night: "assets/screens/now-playing-night.webp",
      day: "assets/screens/now-playing-day.webp",
      altKey: "alt_screen_now_playing"
    },
    "home-feed": {
      night: "assets/screens/home-feed-night.webp",
      day: "assets/screens/home-feed-day.webp",
      altKey: "alt_screen_home"
    },
    "library": {
      night: "assets/screens/library-night.webp",
      day: "assets/screens/library-day.webp",
      altKey: "alt_screen_library"
    },
    "search": {
      night: "assets/screens/search-night.webp",
      day: "assets/screens/search-day.webp",
      altKey: "alt_screen_search"
    }
  };

  const FEATURE_LIGHTBOX = {
    search: {
      night: "assets/screens/feature-search-night.webp",
      day: "assets/screens/feature-search-day.webp",
      width: 640,
      height: 699,
      altKey: "alt_feat_search"
    },
    library: {
      night: "assets/screens/feature-library-night.webp",
      day: "assets/screens/feature-library-day.webp",
      width: 640,
      height: 699,
      altKey: "alt_feat_library"
    }
  };

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fineHoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

  let currentScreen = "now-playing";
  let currentLang = document.documentElement.getAttribute("lang") === "es" ? "es" : "en";
  let currentSha256 = "18876b3d4d4f57220b3c7c9ce20e62fd5f6c5644de1138d11851633882a6e321";
  let swapToken = 0;
  let toastTimer = 0;
  let suppressPhoneClick = false;
  let releaseState = {
    tag: "v1.0.6",
    file: "Sounder-v1.0.6.apk",
    bytes: 13417770,
    publishedAt: "2026-12-23T23:37:38Z",
    apiStatus: null
  };

  const root = document.documentElement;
  const metaTheme = document.getElementById("meta-theme-color");
  const metaDesc = document.getElementById("meta-description");
  const themeBtn = document.getElementById("theme-toggle");
  const themePills = Array.from(document.querySelectorAll(".theme-pill"));
  const langBtns = Array.from(document.querySelectorAll(".lang-btn"));
  const heroStage = document.getElementById("hero-stage");
  const phoneFrame = document.getElementById("phone-frame");
  const heroImg = document.getElementById("hero-screen");
  const heroImgNext = document.getElementById("hero-screen-next");
  const adaptiveImgs = Array.from(document.querySelectorAll(".adaptive-img"));
  const tabBtns = Array.from(document.querySelectorAll(".screen-tab"));
  const copyFeedback = document.querySelector(".js-copy-feedback");
  const apiStatus = document.querySelector(".js-api-status");
  const headerDownload = document.querySelector(".header-download");
  const heroActions = document.getElementById("hero-primary-actions");
  const downloadCta = document.querySelector(".download-cta");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileActionbar = document.getElementById("mobile-actionbar");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const waQrTrigger = document.getElementById("whatsapp-qr-trigger");
  const waQrDialog = document.getElementById("whatsapp-qr-dialog");
  const waQrClose = document.getElementById("whatsapp-qr-close");
  const waCopyBtn = document.getElementById("whatsapp-copy-link");
  const segGroups = Array.from(document.querySelectorAll("[data-seg-group]"));

  function t(key) {
    const dict = I18N[currentLang] || I18N.en;
    return dict[key] || I18N.en[key] || "";
  }

  function getTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function showToast(message) {
    if (!toastEl || !toastText || !message) return;
    toastText.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  function positionSegThumb(group, instant) {
    if (!group) return;
    const thumb = group.querySelector(".seg-thumb");
    const active = group.querySelector(".is-active");
    if (!thumb || !active || !active.offsetWidth) return;

    if (instant) {
      group.classList.add("no-thumb-anim");
    }
    thumb.style.width = active.offsetWidth + "px";
    thumb.style.height = active.offsetHeight + "px";
    thumb.style.transform = "translate3d(" + active.offsetLeft + "px, " + active.offsetTop + "px, 0)";
    group.classList.add("has-thumb");

    if (instant) {
      // Force layout before restoring smooth transitions
      void thumb.offsetWidth;
      group.classList.remove("no-thumb-anim");
    }
  }

  function updateAllSegThumbs(instant) {
    segGroups.forEach((group) => positionSegThumb(group, instant));
  }

  function formatMegabytes(bytes) {
    const mb = bytes / (1024 * 1024);
    const num = new Intl.NumberFormat(currentLang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(mb);
    return num + "\u00A0MB";
  }

  function formatDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat(currentLang, { year: "numeric", month: "long", day: "numeric" }).format(d);
  }

  function renderReleaseStrings() {
    document.querySelectorAll(".js-cta-label").forEach((el) => {
      el.textContent = t("cta_download") + "\u00A0" + releaseState.tag;
    });
    document.querySelectorAll(".js-release-tag").forEach((el) => {
      el.textContent = releaseState.tag;
    });
    document.querySelectorAll(".js-release-file").forEach((el) => {
      el.textContent = releaseState.file;
    });
    if (typeof releaseState.bytes === "number") {
      const sizeText = formatMegabytes(releaseState.bytes);
      document.querySelectorAll(".js-release-size").forEach((el) => {
        el.textContent = sizeText;
      });
    }
    if (releaseState.publishedAt) {
      const dateText = formatDate(releaseState.publishedAt);
      if (dateText) {
        document.querySelectorAll(".js-release-date").forEach((el) => {
          el.textContent = dateText;
        });
      }
    }
    if (apiStatus) {
      if (releaseState.apiStatus === "ok") {
        apiStatus.textContent = t("api_ok").replace("{tag}", releaseState.tag);
      } else if (releaseState.apiStatus === "err") {
        apiStatus.textContent = t("api_err");
      } else {
        apiStatus.textContent = "";
      }
    }
  }

  function applyTheme(theme, persist) {
    swapToken += 1;
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#F1F5F9" : "#0D1117");
    }
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "light" ? t("theme_to_dark") : t("theme_to_light"));
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
    }
    themePills.forEach((pill) => {
      const active = pill.dataset.setTheme === theme;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });
    if (heroImg && SCREENS[currentScreen]) {
      const data = SCREENS[currentScreen];
      const target = theme === "light" ? data.day : data.night;
      heroImg.src = target;
      heroImg.alt = t(data.altKey);
      if (heroImgNext) {
        heroImgNext.classList.add("no-fade");
        heroImgNext.classList.remove("is-visible");
        heroImgNext.src = target;
        void heroImgNext.offsetWidth;
        heroImgNext.classList.remove("no-fade");
      }
    }
    adaptiveImgs.forEach((img) => {
      const target = theme === "light" ? img.dataset.day : img.dataset.night;
      if (target && img.getAttribute("src") !== target) {
        img.src = target;
      }
    });
    updateAllSegThumbs(false);
    if (persist) {
      try {
        localStorage.setItem("sounder-theme", theme);
      } catch (e) {}
    }
  }

  function switchThemeWithTransition(nextTheme) {
    if (nextTheme === getTheme()) return;
    if (typeof document.startViewTransition === "function" && !prefersReducedMotion()) {
      document.startViewTransition(() => {
        applyTheme(nextTheme, true);
      });
    } else {
      applyTheme(nextTheme, true);
    }
  }

  function applyLang(lang, persist, updateUrl) {
    currentLang = lang === "es" ? "es" : "en";
    root.setAttribute("lang", currentLang);
    document.title = t("page_title");
    if (metaDesc) metaDesc.setAttribute("content", t("page_desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.dataset.i18nAlt));
    });

    langBtns.forEach((btn) => {
      const active = btn.dataset.setLang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (themeBtn) {
      themeBtn.setAttribute("aria-label", getTheme() === "light" ? t("theme_to_dark") : t("theme_to_light"));
    }
    if (heroImg && SCREENS[currentScreen]) {
      heroImg.alt = t(SCREENS[currentScreen].altKey);
    }

    renderReleaseStrings();
    updateAllSegThumbs(false);

    if (persist) {
      try {
        localStorage.setItem("sounder-lang", currentLang);
      } catch (e) {}
    }
    if (updateUrl && history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", currentLang);
      history.replaceState(null, "", url.toString());
    }
  }

  function crossfadeHeroTo(nextSrc, nextAlt) {
    if (!heroImg) return;
    if (!heroImgNext || prefersReducedMotion()) {
      heroImg.src = nextSrc;
      heroImg.alt = nextAlt;
      return;
    }

    const token = ++swapToken;
    const loader = new Image();
    loader.onload = () => {
      if (token !== swapToken) return;
      heroImgNext.src = nextSrc;
      heroImgNext.classList.remove("no-fade");
      void heroImgNext.offsetWidth;
      heroImgNext.classList.add("is-visible");

      window.setTimeout(() => {
        if (token !== swapToken) return;
        heroImg.src = nextSrc;
        heroImg.alt = nextAlt;
        heroImgNext.classList.add("no-fade");
        heroImgNext.classList.remove("is-visible");
        void heroImgNext.offsetWidth;
        heroImgNext.classList.remove("no-fade");
      }, 280);
    };
    loader.onerror = () => {
      if (token !== swapToken) return;
      heroImg.src = nextSrc;
      heroImg.alt = nextAlt;
    };
    loader.src = nextSrc;
  }

  function setScreen(screenKey, updateUrl) {
    if (!SCREENS[screenKey] || !heroImg) return;
    currentScreen = screenKey;
    const theme = getTheme();
    const data = SCREENS[screenKey];
    const nextSrc = theme === "light" ? data.day : data.night;

    if (heroStage) {
      heroStage.dataset.screen = screenKey;
    }

    tabBtns.forEach((btn) => {
      const active = btn.dataset.screen === screenKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    updateAllSegThumbs(false);

    if (heroImg.getAttribute("src") !== nextSrc) {
      crossfadeHeroTo(nextSrc, t(data.altKey));
    } else {
      heroImg.alt = t(data.altKey);
    }

    if (updateUrl && history.replaceState) {
      const url = new URL(window.location.href);
      if (screenKey === "now-playing") {
        url.searchParams.delete("screen");
      } else {
        url.searchParams.set("screen", screenKey);
      }
      history.replaceState(null, "", url.toString());
    }
  }

  function openLightbox(mode) {
    if (!lightbox || !lightboxImg || !lightboxCaption || typeof lightbox.showModal !== "function") return;
    const theme = getTheme();
    let src = "";
    let caption = "";
    let width = 540;
    let height = 1151;

    if (mode === "hero" && SCREENS[currentScreen]) {
      const screen = SCREENS[currentScreen];
      src = theme === "light" ? screen.day : screen.night;
      caption = t(screen.altKey);
    } else if (FEATURE_LIGHTBOX[mode]) {
      const feat = FEATURE_LIGHTBOX[mode];
      src = theme === "light" ? feat.day : feat.night;
      caption = t(feat.altKey);
      width = feat.width;
      height = feat.height;
    } else {
      return;
    }

    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxImg.width = width;
    lightboxImg.height = height;
    lightboxCaption.textContent = caption;
    lightbox.showModal();
  }

  // Initialize screen from query parameter if present
  const params = new URLSearchParams(window.location.search);
  const initialScreen = params.get("screen");
  if (initialScreen && SCREENS[initialScreen]) {
    currentScreen = initialScreen;
  }

  applyLang(currentLang, false, false);
  applyTheme(getTheme(), false);
  setScreen(currentScreen, false);
  updateAllSegThumbs(true);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateAllSegThumbs(true));
  }

  let resizeRaf = 0;
  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(() => updateAllSegThumbs(true));
  }, { passive: true });

  // Preload opposite-theme preview images on idle to eliminate blank flash on swap
  function preloadOppositeThemeAssets() {
    const urls = new Set();
    adaptiveImgs.forEach((img) => {
      if (img.dataset.day) urls.add(img.dataset.day);
      if (img.dataset.night) urls.add(img.dataset.night);
    });
    Object.values(SCREENS).forEach((s) => {
      if (s.day) urls.add(s.day);
      if (s.night) urls.add(s.night);
    });
    urls.forEach((url) => {
      const pre = new Image();
      pre.src = url;
    });
  }
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preloadOppositeThemeAssets, { timeout: 1200 });
  } else {
    window.setTimeout(preloadOppositeThemeAssets, 250);
  }

  // Mobile menu sheet (<dialog>)
  let mobileMenuNavigated = false;
  function closeMobileMenu(skipRestoreFocus) {
    if (!mobileMenu || !mobileMenu.open) return;
    mobileMenuNavigated = Boolean(skipRestoreFocus);
    mobileMenu.close();
  }
  if (mobileMenuToggle && mobileMenu && typeof mobileMenu.showModal === "function") {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenuNavigated = false;
      mobileMenu.showModal();
      mobileMenuToggle.setAttribute("aria-expanded", "true");
      window.requestAnimationFrame(() => updateAllSegThumbs(true));
    });
    mobileMenu.addEventListener("close", () => {
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      if (!mobileMenuNavigated) {
        mobileMenuToggle.focus();
      }
      mobileMenuNavigated = false;
    });
    mobileMenu.addEventListener("click", (e) => {
      if (e.target === mobileMenu) closeMobileMenu(false);
    });
    if (mobileMenuClose) {
      mobileMenuClose.addEventListener("click", () => closeMobileMenu(false));
    }
    mobileMenu.querySelectorAll(".mobile-menu-nav a").forEach((link) => {
      link.addEventListener("click", () => closeMobileMenu(true));
    });
  }

  // Contextual mobile bottom Download action bar (<= 720px)
  const mobileBarQuery = window.matchMedia("(max-width: 720px)");
  if (mobileActionbar && heroActions && "IntersectionObserver" in window) {
    let heroPastAbove = false;
    let downloadVisible = false;
    let scrollingUp = false;
    let lastScrollY = window.scrollY;

    function syncActionbar() {
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 120;
      const hasFocusInside = mobileActionbar.contains(document.activeElement);
      const shouldShow = mobileBarQuery.matches && heroPastAbove && !downloadVisible && (scrollingUp || nearBottom || hasFocusInside);
      mobileActionbar.classList.toggle("is-visible", shouldShow);
      root.classList.toggle("has-actionbar", shouldShow);
      if (shouldShow) {
        mobileActionbar.removeAttribute("inert");
      } else {
        mobileActionbar.setAttribute("inert", "");
      }
    }

    const barHeroObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      heroPastAbove = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
      syncActionbar();
    }, { threshold: 0 });
    barHeroObserver.observe(heroActions);

    if (downloadCta) {
      const barDownloadObserver = new IntersectionObserver((entries) => {
        downloadVisible = entries[0].isIntersecting;
        syncActionbar();
      }, { threshold: 0.1 });
      barDownloadObserver.observe(downloadCta);
    }

    let dirRaf = 0;
    window.addEventListener("scroll", () => {
      if (dirRaf) return;
      dirRaf = window.requestAnimationFrame(() => {
        dirRaf = 0;
        const y = window.scrollY;
        const delta = y - lastScrollY;
        if (Math.abs(delta) >= 8) {
          scrollingUp = delta < 0;
          lastScrollY = y;
        }
        syncActionbar();
      });
    }, { passive: true });
    window.addEventListener("resize", syncActionbar, { passive: true });
    mobileActionbar.addEventListener("focusout", () => window.setTimeout(syncActionbar, 0));
    syncActionbar();
  }

  // Contextual header Download button once hero CTA scrolls out of view
  if (headerDownload && heroActions && "IntersectionObserver" in window) {
    const ctaObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      const show = !entry.isIntersecting && entry.boundingClientRect.bottom < 80;
      headerDownload.classList.toggle("is-visible", show);
      headerDownload.setAttribute("aria-hidden", String(!show));
      headerDownload.tabIndex = show ? 0 : -1;
    }, { threshold: 0, rootMargin: "-64px 0px 0px 0px" });
    ctaObserver.observe(heroActions);
  }

  // Scroll-spy active nav links
  const spyLinks = Array.from(document.querySelectorAll("[data-spy-link]"));
  const spySections = Array.from(document.querySelectorAll("[data-spy-section]"));
  if (spyLinks.length && spySections.length && "IntersectionObserver" in window) {
    const visibleSections = new Set();
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const key = entry.target.dataset.spySection;
        if (entry.isIntersecting) {
          visibleSections.add(key);
        } else {
          visibleSections.delete(key);
        }
      });
      const activeKey = ["controls", "features", "download"].find((k) => visibleSections.has(k)) || "";
      spyLinks.forEach((link) => {
        const isCurrent = link.dataset.spyLink === activeKey;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-32% 0px -56% 0px", threshold: 0 });
    spySections.forEach((sec) => spyObserver.observe(sec));
  }

  // Subtle 3D pointer tilt on hero phone (fine pointer + hover only)
  if (phoneFrame && heroStage && fineHoverQuery.matches && !prefersReducedMotion()) {
    let tiltRaf = 0;
    let targetX = 0;
    let targetY = 0;

    function flushTilt() {
      tiltRaf = 0;
      phoneFrame.style.setProperty("--tilt-x", targetX.toFixed(2) + "deg");
      phoneFrame.style.setProperty("--tilt-y", targetY.toFixed(2) + "deg");
    }

    phoneFrame.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
      const rect = phoneFrame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = nx * 8;
      targetX = ny * -8;
      phoneFrame.classList.add("is-tilting");
      if (!tiltRaf) tiltRaf = window.requestAnimationFrame(flushTilt);
    });

    phoneFrame.addEventListener("pointerleave", () => {
      phoneFrame.classList.remove("is-tilting");
      targetX = 0;
      targetY = 0;
      if (!tiltRaf) tiltRaf = window.requestAnimationFrame(flushTilt);
    });
  }

  // Horizontal touch swipe on phone frame to cycle screens
  if (phoneFrame) {
    let touchStartX = 0;
    let touchStartY = 0;
    phoneFrame.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    phoneFrame.addEventListener("touchend", (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        const idx = SCREEN_ORDER.indexOf(currentScreen);
        const dir = dx < 0 ? 1 : -1;
        const nextKey = SCREEN_ORDER[(idx + dir + SCREEN_ORDER.length) % SCREEN_ORDER.length];
        suppressPhoneClick = true;
        setScreen(nextKey, true);
        window.setTimeout(() => { suppressPhoneClick = false; }, 350);
      }
    }, { passive: true });
  }

  // Language & Theme events
  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.setLang, true, true));
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      switchThemeWithTransition(getTheme() === "light" ? "dark" : "light");
    });
  }

  themePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = pill.dataset.setTheme === "light" ? "light" : "dark";
      switchThemeWithTransition(target);
    });
  });

  // Tab events
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => setScreen(btn.dataset.screen, true));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = tabBtns[(idx + dir + tabBtns.length) % tabBtns.length];
        next.focus();
        setScreen(next.dataset.screen, true);
      }
    });
  });

  // Lightbox triggers & close handlers
  document.querySelectorAll("[data-lightbox-mode]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (trigger.id === "hero-zoom-trigger" && suppressPhoneClick) return;
      openLightbox(trigger.dataset.lightboxMode);
    });
  });

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  // WhatsApp Channel QR modal & copy-link feedback
  if (waQrTrigger && waQrDialog && typeof waQrDialog.showModal === "function") {
    waQrTrigger.addEventListener("click", () => {
      waQrDialog.showModal();
    });
  }

  if (waQrDialog && waQrClose) {
    waQrClose.addEventListener("click", () => waQrDialog.close());
    waQrDialog.addEventListener("click", (e) => {
      if (e.target === waQrDialog) waQrDialog.close();
    });
  }

  if (waCopyBtn) {
    waCopyBtn.addEventListener("click", async () => {
      try {
        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
          throw new Error("Clipboard unavailable");
        }
        await navigator.clipboard.writeText(WHATSAPP_CHANNEL_URL);
        showToast(t("wa_toast_copied"));
      } catch (e) {
        showToast(t("wa_copy_fail"));
      }
    });
  }

  // Copy SHA-256 + Toast feedback
  document.querySelectorAll(".js-copy-sha").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const isInline = btn.dataset.copyVariant === "inline";
      try {
        await navigator.clipboard.writeText(currentSha256);
        showToast(t("toast_copied"));
        if (copyFeedback && isInline) {
          copyFeedback.textContent = t("copied_short");
          window.setTimeout(() => { copyFeedback.textContent = ""; }, 2200);
        } else {
          btn.textContent = t("copied_long");
          window.setTimeout(() => {
            btn.textContent = isInline ? t("copy_sha_short") : t("copy_sha_long");
          }, 2200);
        }
      } catch (e) {
        if (copyFeedback) copyFeedback.textContent = t("copy_fail");
        showToast(t("copy_fail"));
      }
    });
  });

  // Download click toast
  document.querySelectorAll(".js-apk-link").forEach((link) => {
    link.addEventListener("click", () => {
      showToast(t("toast_downloading").replace("{tag}", releaseState.tag));
    });
  });

  function extractSha256(asset, body) {
    if (asset && typeof asset.digest === "string" && asset.digest.startsWith("sha256:")) {
      return asset.digest.slice(7).trim();
    }
    if (typeof body === "string") {
      const m = body.match(/SHA-256[^0-9a-fA-F]*([0-9a-fA-F]{64})/);
      if (m) return m[1].toLowerCase();
    }
    return "";
  }

  async function loadLatestRelease() {
    try {
      const res = await fetch(RELEASES_API, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const assets = Array.isArray(data.assets) ? data.assets : [];
      const apk = assets.find((a) => typeof a.name === "string" && a.name.toLowerCase().endsWith(".apk"));
      if (!apk || !apk.browser_download_url) return;

      releaseState = {
        tag: data.tag_name || releaseState.tag,
        file: apk.name,
        bytes: typeof apk.size === "number" ? apk.size : releaseState.bytes,
        publishedAt: data.published_at || releaseState.publishedAt,
        apiStatus: "ok"
      };

      document.querySelectorAll(".js-apk-link").forEach((el) => {
        el.href = apk.browser_download_url;
      });
      if (data.html_url) {
        document.querySelectorAll(".js-release-notes-link").forEach((el) => {
          el.href = data.html_url;
        });
      }
      const sha = extractSha256(apk, data.body);
      if (sha) {
        currentSha256 = sha;
        document.querySelectorAll(".js-sha-value").forEach((el) => {
          el.textContent = sha;
        });
      }
      renderReleaseStrings();
    } catch (e) {
      releaseState.apiStatus = "err";
      renderReleaseStrings();
    }
  }

  loadLatestRelease();
})();
