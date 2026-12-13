// SETTINGS: This is the main place you customize the advent calendar.
// You can change:
// - TITLE, SUBTITLE, AND FOOTER
// - BACKGROUND IMAGE
// - FONTS
// - COLORS
// - THE YEAR
// - THE 25 DAY LINKS + PREVIEW TEXT/IMAGE
//
// Edit the values below, save, and refresh. On GitHub Pages, commit and push.

window.ADVENT_SETTINGS = {
  // Shown at the top of the page. Leave a string empty to keep the HTML text.
  title: "Holiday Advent Calendar",
  subtitle: "A small surprise each day until Christmas",
  footer: "Made for the holiday season.",

  // ---- BASIC APPEARANCE ----
  theme: {
    // Optional photo behind the page. Leave "" for the plain evergreen background.
    // Use a file in this repo (e.g. "assets/snow.jpg") or an absolute URL.
    backgroundImage: "",

    // Body text.
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif',

    // Titles and day numbers.
    displayFont: '"Fraunces", "Iowan Old Style", Palatino, Georgia, serif',

    // Cranberry. Used for day numbers, the modal label, and the surprise button.
    accentColor: "#9d1c28",

    // Warm taupe. Used for days that are still wrapped.
    lockedColor: "#a89880",

    // Gold. Used for today's door.
    todayColor: "#c4a15a",

    // Pine green. Used for doors that have already opened.
    pastColor: "#1f6b45",
  },

  // ---- CALENDAR YEAR ----
  // Doors unlock from December 1 through December 25 of this year.
  // Before that month they stay wrapped. After Christmas they all stay open.
  year: 2026,

  // Optional. Set to "YYYY-MM-DD" to preview the calendar as of that day.
  // Leave it null so the calendar follows the real date.
  previewDate: null,

  // ---- DAY CONFIGURATION ----
  // One entry for each day from 1 to 25.
  // For each day you can edit:
  // - title: short label shown in the modal
  // - url: where the "Open surprise" button goes
  // - description: short preview text (shown in box once date has passed, and in modal)
  // - previewImage: optional small image shown as a preview inside the box after the date has passed
  //
  // TIP: This is the main part you'll update each year.
  days: [
    {
      day: 1,
      title: "R0-MANCE!",
      url: "https://archive.org/details/it.-happened.-one.-night.-1934.1080p.-blu-ray.x-264.-yify",
      description: "A reporter and an heiress duke it out in the screwball classic..and find ROMANCE!",
      previewImage: "https://static1.squarespace.com/static/539dffebe4b080549e5a5df5/53e7dd65e4b0c0d88b5a8d16/646b814c32722b02aec2248f/1759419156987/It-Happened-One-Night-vintage-movie-poster-museum-outlets.jpg?format=1500w",
    },
    {
      day: 2,
      title: "The Best Chocolate Chip Cookies!",
      url: "https://recipesage.com/api/share/recipe/9397fc3f-2c9a-47b7-a5f5-84f853e3a524",
      description: "This recipe is our for our favorite chocolate chip cookies ever!",
      previewImage: "",
    },
    {
      day: 3,
      title: "Winter Walk",
      url: "https://www.google.com/maps",
      description: "Find a new route for a peaceful winter walk.",
      previewImage: "",
    },
    {
      day: 4,
      title: "Holiday Movie Night",
      url: "https://www.letterboxd.com/",
      description: "Pick a classic movie to watch tonight.",
      previewImage: "",
    },
    {
      day: 5,
      title: "Write a Card",
      url: "https://mail.google.com/",
      description: "Send a kind note or card to someone you appreciate.",
      previewImage: "",
    },
    {
      day: 6,
      title: "Give Back",
      url: "https://www.donorschoose.org/",
      description: "Find a way to give—time, money, or kindness.",
      previewImage: "",
    },
    {
      day: 7,
      title: "Photo Memory",
      url: "https://photos.google.com/",
      description: "Look back at a favorite memory from this year.",
      previewImage: "",
    },
    {
      day: 8,
      title: "Learn Something",
      url: "https://www.wikipedia.org/",
      description: "Discover a new fact or tradition from another culture.",
      previewImage: "",
    },
    {
      day: 9,
      title: "Build Something",
      url: "https://www.instructables.com/",
      description: "Try a small DIY project or craft.",
      previewImage: "",
    },
    {
      day: 10,
      title: "Gratitude List",
      url: "https://keep.google.com/",
      description: "Write down three things you're grateful for today.",
      previewImage: "",
    },
    {
      day: 11,
      title: "Game Night",
      url: "https://boardgamearena.com/",
      description: "Play a game with someone you care about.",
      previewImage: "",
    },
    {
      day: 12,
      title: "New Recipe",
      url: "https://tasty.co/",
      description: "Try cooking or ordering a dish you've never had.",
      previewImage: "",
    },
    {
      day: 13,
      title: "Starry Night",
      url: "https://stellarium-web.org/",
      description: "Look up at the night sky and find a new constellation.",
      previewImage: "",
    },
    {
      day: 14,
      title: "Acts of Kindness",
      url: "https://www.randomactsofkindness.org/",
      description: "Do one small, unexpected kind thing today.",
      previewImage: "",
    },
    {
      day: 15,
      title: "Story Time",
      url: "https://www.gutenberg.org/",
      description: "Read a short story or a chapter of a favorite book.",
      previewImage: "",
    },
    {
      day: 16,
      title: "Warm Drink",
      url: "https://www.youtube.com/results?search_query=hot+chocolate+recipe",
      description: "Make a special warm drink and savor it slowly.",
      previewImage: "",
    },
    {
      day: 17,
      title: "Future Plans",
      url: "https://calendar.google.com/",
      description: "Plan a small gathering or call with someone you miss.",
      previewImage: "",
    },
    {
      day: 18,
      title: "Creative Break",
      url: "https://www.canva.com/",
      description: "Draw, design, or doodle something festive.",
      previewImage: "",
    },
    {
      day: 19,
      title: "Listen Deeply",
      url: "https://podcasts.apple.com/",
      description: "Find a thoughtful podcast episode and really listen.",
      previewImage: "",
    },
    {
      day: 20,
      title: "Lights & Sparkle",
      url: "https://www.pinterest.com/search/pins/?q=holiday%20lights",
      description: "Go see some lights, even if it’s just your own tree.",
      previewImage: "",
    },
    {
      day: 21,
      title: "Unplug",
      url: "https://www.timeanddate.com/timer/",
      description: "Set a timer and spend a short while fully offline.",
      previewImage: "",
    },
    {
      day: 22,
      title: "Call Someone",
      url: "tel:",
      description: "Call or voice message someone you haven't talked to in a while.",
      previewImage: "",
    },
    {
      day: 23,
      title: "Reflect",
      url: "https://www.notion.so/",
      description: "Journal about what this year has meant to you.",
      previewImage: "",
    },
    {
      day: 24,
      title: "Share Joy",
      url: "https://www.instagram.com/",
      description: "Share something that made you smile today.",
      previewImage: "",
    },
    {
      day: 25,
      title: "Celebrate",
      url: "https://www.youtube.com/results?search_query=holiday+music",
      description: "Turn up the music and celebrate however feels right.",
      previewImage: "",
    },
  ],
};


