## Advent Calendar – GitHub Pages Static Site

This repository is a **ready-to-use digital advent calendar** for December 2026.  
Clone it once, then change the **title**, **colors**, **year**, and the **25 day entries** (links + previews) to make it your own.

### 1. Getting started

- **Step 1 – Clone**
  - Clone the repo locally.
- **Step 2 – Open**
  - Open `index.html` in a browser to preview locally.
- **Step 3 – Deploy**
  - Push to GitHub, then enable GitHub Pages (e.g. `Settings → Pages → Source: GitHub Actions` or `main` branch).

### 2. Yearly customization (no build step)

You mainly edit **one file**: `settings.js`.

- **Words**
  - Change `title`, `subtitle`, and `footer`.
- **Background image**
  - Leave `theme.backgroundImage` as `""` for the plain evergreen page, or set a file path or image URL.
- **Fonts**
  - `theme.fontFamily` is body text. `theme.displayFont` is the title and the day numbers.
- **Colors**
  - `accentColor` is cranberry (numbers and the surprise button).
  - `lockedColor`, `todayColor`, and `pastColor` tint wrapped, today, and opened doors.
- **Year**
  - `year` is `2026`. Doors follow December 1–25 of that year. Change the number for another Christmas.
- **Preview**
  - `previewDate` stays `null` for the real date. Set it to `"2026-12-10"` (or any `YYYY-MM-DD`) to see how the doors look on that day.

### 3. Editing the 25 days (links + previews)

In `settings.js`, update the `days` array. Each day looks like:

```js
{
  day: 1,
  title: "Cozy Playlist",              // Shown in the modal and on the card (when unlocked)
  url: "https://open.spotify.com/",    // Where the "Open surprise" button goes
  description: "Short preview text",   // Shown as preview on the card after the date passes
  previewImage: ""                     // Optional image URL shown as a thumbnail and in the modal
}
```

- **Required to change per year**
  - `url` and `description` (and optionally `title` and `previewImage`).
- **What visitors see**
  - **Before the date:** the door shows the day number and “Wrapped”.
  - **On that date:** the door is outlined in gold; clicking opens the note and link.
  - **After the date:** the door shows the title and a short preview.

### 4. “What you see is what you edit”

- **Visual look**
  - Background, font, and overall colors are controlled by `settings.js` (or CSS variables at the top of `styles.css` if you prefer).
  - If you change the background URL and font, you’ll see it reflected immediately when refreshing `index.html`.
- **Text**
  - Change `title`, `subtitle`, and `footer` in `settings.js`.
  - The same words also live in `index.html` (`#site-title`, `#site-subtitle`, `#site-footer`) and are replaced when the settings fields are filled in.

### 5. How date‑locking works

- The calendar is tied to **December 1–25** of the configured `year`.
- **Before December** of that year: every door stays wrapped. On November 28, 2026, that means all 25 doors.
- **During December 1–25** of that year:
  - Earlier days are opened and show their title and preview.
  - The current day is marked **Today**.
  - Later days stay wrapped.
- **After December 25** of that year, including any later year: all 25 doors stay open.

### 6. Local preview vs. GitHub Pages

- To quickly preview:
  - Just double‑click `index.html` (or serve via a simple local HTTP server if you prefer).
- On GitHub Pages:
  - Once GitHub Pages is enabled, the site is static and uses only HTML/CSS/JS—no build or backend is required.


