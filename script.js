// Renders the advent calendar from window.ADVENT_SETTINGS.

(function () {
  const settings = window.ADVENT_SETTINGS || {};
  const theme = settings.theme || {};

  function applyTheme() {
    const root = document.documentElement;

    if (theme.fontFamily) {
      root.style.setProperty("--calendar-font-family", theme.fontFamily);
    }
    if (theme.displayFont) {
      root.style.setProperty("--calendar-display-font", theme.displayFont);
    }
    if (theme.accentColor) {
      root.style.setProperty("--calendar-accent-color", theme.accentColor);
    }
    if (theme.lockedColor) {
      root.style.setProperty("--calendar-locked-color", theme.lockedColor);
    }
    if (theme.todayColor) {
      root.style.setProperty("--calendar-today-color", theme.todayColor);
    }
    if (theme.pastColor) {
      root.style.setProperty("--calendar-past-color", theme.pastColor);
    }

    if (theme.backgroundImage) {
      root.style.setProperty(
        "--calendar-background-image",
        `url("${theme.backgroundImage}")`
      );
      document.body.classList.add("has-photo");
    }

    const titleEl = document.getElementById("site-title");
    const subtitleEl = document.getElementById("site-subtitle");
    const footerEl = document.getElementById("site-footer");

    if (settings.title && titleEl) {
      titleEl.textContent = settings.title;
      document.title = settings.title;
    }
    if (settings.subtitle && subtitleEl) {
      subtitleEl.textContent = settings.subtitle;
    }
    if (settings.footer && footerEl) {
      footerEl.textContent = settings.footer;
    }
  }

  // "YYYY-MM-DD" is read as a local calendar day, so a preview does not
  // slip backward for people west of UTC.
  function parsePreviewDate(value) {
    if (!value) return null;
    const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  }

  // Compare the real current date with December 1–25 of the configured year.
  // Changing only the year on "today" would mis-label January of the next year
  // as still being before December.
  function getTodayInfo(year) {
    const now = parsePreviewDate(settings.previewDate) || new Date();
    const calendarYear = Number(year) || now.getFullYear();
    const seasonStart = new Date(calendarYear, 11, 1, 0, 0, 0, 0);
    const seasonEnd = new Date(calendarYear, 11, 25, 23, 59, 59, 999);

    if (now < seasonStart) {
      return { mode: "before", todayDay: null, year: calendarYear };
    }
    if (now > seasonEnd) {
      return { mode: "after", todayDay: 25, year: calendarYear };
    }
    return { mode: "during", todayDay: now.getDate(), year: calendarYear };
  }

  function getDayStatus(dayNumber, todayInfo) {
    if (todayInfo.mode === "before") return "locked";
    if (todayInfo.mode === "after") return "past";
    if (dayNumber < todayInfo.todayDay) return "past";
    if (dayNumber === todayInfo.todayDay) return "today";
    return "locked";
  }

  function buildCalendar() {
    const grid = document.getElementById("calendar-grid");
    if (!grid) return;

    const year = settings.year || new Date().getFullYear();
    const todayInfo = getTodayInfo(year);
    const yearEl = document.getElementById("calendar-year");
    if (yearEl) {
      yearEl.textContent = `December ${todayInfo.year}`;
    }

    const dayConfigByNumber = {};
    (settings.days || []).forEach((entry) => {
      if (entry.day >= 1 && entry.day <= 25) {
        dayConfigByNumber[entry.day] = entry;
      }
    });

    for (let day = 1; day <= 25; day += 1) {
      const status = getDayStatus(day, todayInfo);
      const cfg = dayConfigByNumber[day] || {
        day,
        title: `Day ${day}`,
        url: "#",
        description: "",
      };
      const isOpen = status !== "locked";

      const card = document.createElement("button");
      card.type = "button";
      card.className = `day-card is-${status}${isOpen ? " is-clickable" : ""}${
        day === 25 ? " is-christmas" : ""
      }`;
      card.dataset.day = String(day);
      card.dataset.status = status;
      if (!isOpen) card.disabled = true;

      const labels = {
        locked: `December ${day}, ${todayInfo.year}, still wrapped`,
        today: `December ${day}, ${todayInfo.year}, open today's door`,
        past: `December ${day}, ${todayInfo.year}, opened`,
      };
      card.setAttribute("aria-label", labels[status]);

      const top = document.createElement("div");
      const numberEl = document.createElement("div");
      numberEl.className = "day-card-number";
      numberEl.textContent = String(day);

      const labelEl = document.createElement("div");
      labelEl.className = "day-card-label";
      labelEl.textContent = isOpen ? cfg.title || `Day ${day}` : "Wrapped";

      top.appendChild(numberEl);
      top.appendChild(labelEl);

      const preview = document.createElement("div");
      if (isOpen && cfg.description) {
        const previewText = document.createElement("div");
        previewText.className = "day-card-preview";
        previewText.textContent = cfg.description;
        preview.appendChild(previewText);
      }
      if (isOpen && cfg.previewImage) {
        const img = document.createElement("img");
        img.className = "day-card-preview-image";
        img.src = cfg.previewImage;
        img.alt = "";
        preview.appendChild(img);
      }

      const footer = document.createElement("div");
      footer.className = "day-card-footer";

      const badge = document.createElement("span");
      badge.className = "badge";
      const icon = document.createElement("span");
      icon.className = "day-card-status-icon";
      icon.setAttribute("aria-hidden", "true");

      if (status === "locked") {
        badge.textContent = "Wait";
        icon.textContent = "❄";
      } else if (status === "today") {
        badge.classList.add("badge-today");
        badge.textContent = "Today";
        icon.textContent = "✦";
      } else {
        badge.classList.add("badge-open");
        badge.textContent = "Open";
        icon.textContent = "✓";
      }

      footer.appendChild(badge);
      footer.appendChild(icon);
      card.appendChild(top);
      card.appendChild(preview);
      card.appendChild(footer);

      if (isOpen) {
        card.addEventListener("click", () => openModal(cfg, day, todayInfo.year));
      }

      grid.appendChild(card);
    }
  }

  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalPreview = document.getElementById("modal-preview");
  const modalLink = document.getElementById("modal-link");

  function openModal(cfg, day, year) {
    if (!modalBackdrop) return;

    modalKicker.textContent = `December ${day}, ${year}`;
    modalTitle.textContent = cfg.title || `Day ${day}`;
    modalDescription.textContent = cfg.description || "";
    modalPreview.innerHTML = "";

    if (cfg.previewImage) {
      const img = document.createElement("img");
      img.src = cfg.previewImage;
      img.alt = cfg.title || `Day ${day}`;
      modalPreview.appendChild(img);
    }

    if (cfg.url && cfg.url !== "#") {
      modalLink.href = cfg.url;
      modalLink.hidden = false;
    } else {
      modalLink.hidden = true;
    }

    modalBackdrop.classList.add("is-visible");
    modalBackdrop.setAttribute("aria-hidden", "false");
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-visible");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  function createSnow() {
    const container = document.getElementById("snow");
    if (!container) return;

    const flakes = ["❄", "❅", "❆"];
    const count = 18;

    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = flakes[i % flakes.length];
      flake.style.left = `${(i * 47) % 100}%`;
      flake.style.fontSize = `${0.7 + (i % 5) * 0.18}rem`;
      flake.style.opacity = String(0.35 + (i % 4) * 0.15);
      flake.style.animationDuration = `${11 + (i % 7)}s`;
      flake.style.animationDelay = `${-1 * ((i * 1.7) % 12)}s`;
      container.appendChild(flake);
    }
  }

  applyTheme();
  buildCalendar();
  createSnow();
})();
