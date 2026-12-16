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
  previewDate: "null",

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
      title: "Christmas Yes, but Spookiness First.",
      url: "https://archive.org/details/the-cat-and-the-canary-1939-legendado-pt",
      description: "Bob Hope and Paulette Goddard yuck it up in this spooky noir.",
      previewImage: "https://www.classic-monsters.com/wp-content/uploads/2019/11/Cat-and-the-Canary-Main.jpg",
    },
    {
      day: 2,
      title: "Deck the Halls!",
      url: "https://www.youtube.com/watch?v=tB2O3mY1zMU",
      description: "Make a wreath worthy of any Victorian Lady",
      previewImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFcqw1MfnGqOzJP8vUDRGkEYC9fIeVF4myvG6v7m5uaw&s=10",
    },
    {
      day: 3,
      title: "Mystery Box?",
      url: "https://www.youtube.com/watch?v=-j1g81iM28g&list=PLSvzsX4wJ8Gw&index=2",
      description: "Uncover a charming mystery on the top of an antique box!",
      previewImage: "https://assets-cdn.vam.ac.uk/2017/11/07/14/21/25/0641ab5d-ea2b-4161-85e4-1f825d6ede62/2560.jpg",
    },
    {
      day: 4,
      title: "Hot Chocolate Fit for a King",
      url: "https://www.youtube.com/watch?v=GnQJCPlPsuo&list=PLSvzsX4wJ8Gw&index=15",
      description: "Learn how to make the same hot chocolate that they drink at Versailles.",
      previewImage: "https://static.wixstatic.com/media/8f3e59_c01df25488d74c75a17732a351d031b5~mv2.png/v1/fill/w_855,h_859,al_c,q_90,enc_avif,quality_auto/8f3e59_c01df25488d74c75a17732a351d031b5~mv2.png",
    },
    {
      day: 5,
      title: "Don't Eat the Gingerbread!",
      url: "https://www.instructables.com/Cardboard-Gingerbread-Cat-House",
      description: "Make a HUGE gingerbread house out of cardboard! But don't take a bite out of it!",
      previewImage: "https://content.instructables.com/FAX/7FGF/KHVZOCVX/FAX7FGFKHVZOCVX.png?frame=true&width=875&height=1024&fit=bounds&md=MjAyMC0xMS0yNCAxMDo1NDoyMC4w",
    },
    {
      day: 6,
      title: "I would give my HEART.",
      url: "https://www.youtube.com/watch?v=cBCYZ9jIJkI&list=PLSvzsX4wJ8Gw&index=14",
      description: "Listen to a choir sing poet Christina Rosetti's In the Bleak Midwinter, where there was snow on snow on snow.",
      previewImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc9owtzQYiUZDZcmLywZ9hZEqBA7R32ugcsX52KWv9aA&s=10",
    },
    {
      day: 7,
      title: "Ye Olde Christmas",
      url: "https://archive.org/details/oldchristmas",
      description: "Listen to Washington Irvings' Sketches of Yuletides of Yore",
      previewImage: "https://kwp-books.com/WebRoot/Store5/Shops/73a11093-7524-4146-939a-23d6357b44fc/61E8/4763/6BDA/A872/1C98/0A48/332A/7EC6/OC_Front1.jpg",
    },
    {
      day: 8,
      title: "Totally Eatable Logs.",
      url: "https://www.kingarthurbaking.com/recipes/easy-buche-de-noel-recipe",
      description: "Nothing says Christmas like eating the whole Buche.",
      previewImage: "https://www.kingarthurbaking.com/sites/default/files/styles/lg_1x_1360px/public/2019-10/buche-de-noel_0919_0.jpg?itok=dX8GRI5D",
    },
    {
      day: 9,
      title: "Muppets for Christmas!",
      url: "https://archive.org/details/jim-hensons-the-storyteller-greek-myths-mkv",
      description: "Learn about Greek Myths with the help of some familiar friends.",
      previewImage: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Title.greekmyths.jpg/250px-Title.greekmyths.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    },
    {
      day: 10,
      title: "Would You Steal a Stollen?",
      url: "https://www.youtube.com/watch?v=6l-RWZ8KiFU&t=323s",
      description: "Learn the history of Germany's most famous Christmas Bread!",
      previewImage: "https://content.zingermans.com/app/uploads/2023/06/stollen_2016-460x244.jpg",
    },
    {
      day: 11,
      title: "Think you have it bad...",
      url: "https://www.youtube.com/watch?v=hHWPvEYjy6o&t=524s",
      description: "Ever wonder what the worst job was to have at Christmas?",
      previewImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyHdNi-Pc3DFtoHMxISsPdQrlEmjmXNvrnZOVHtW5MEA&s=10",
    },
    {
      day: 12,
      title: "Cookies that look like the movie house floor!",
      url: "https://recipesage.com/api/share/recipe/a81c1ba2-011a-42c1-9763-95531345f8d0",
      description: "Try your hand at making the silliest, tastiest cookies - and maybe add a Christmas twist with candy canes!",
      previewImage: "https://chefbook-prod.s3.us-west-2.amazonaws.com/1765661385340-284ddf4cc2c555",
    },
    {
      day: 13,
      title: "One Pudding House, Please.",
      url: "https://makerworld.com/en/models/888715-christmas-pudding-village-house#profileId-844644",
      description: "Print one or a little village of cute Christmas Pudding Houses!",
      previewImage: "https://makerworld.bblmw.com/makerworld/model/US4aa63595521bfe/design/2024-12-24_9230caa66463b.jpg?x-oss-process=image/resize,w_1000/format,webp",
    },
    {
      day: 14,
      title: "The Mystery Box Returns!",
      url: "https://www.youtube.com/watch?v=XKBpnTZS0rY&list=PLSvzsX4wJ8Gw&index=1",
      description: "Decode the spooky message on the top of the fantastical mystery box.",
      previewImage: "https://assets-cdn.vam.ac.uk/2017/11/07/14/21/25/0641ab5d-ea2b-4161-85e4-1f825d6ede62/2560.jpg",
    },
    {
      day: 15,
      title: "More Storytelling Muppets!",
      url: "https://archive.org/details/jim-hensons-the-storyteller-mkv",
      description: "Join the muppets for some retellings of traditional folktales.",
      previewImage: "https://m.media-amazon.com/images/S/pv-target-images/fbdd26eb15105cb057be3d8d3ea9bab4e1bd767d49cbf3cf91a44d3b15e69c9b.jpg",
    },
    {
      day: 16,
      title: "Sinking Apple Cake",
      url: "https://recipesage.com/api/share/recipe/ca14bd57-aadb-44af-bc35-b70b229c136e",
      description: "This recipe is actually very easy to make! Try this delicous M&N favorite with whipped cream flavored with almond extract.",
      previewImage: "https://chefbook-prod.s3.us-west-2.amazonaws.com/1579019803677",
    },
    {
      day: 17,
      title: "Hark the Paper Angels Sing!",
      url: "https://www.youtube.com/watch?v=r4CEFH2l_Qc&t=1s",
      description: "Create a paper angel garland to sing over your nativity.",
      previewImage: "https://www.english-heritage.org.uk/siteassets/home/members-area/exclusive-content/2018/angel-garland/angel-garland-header1440x612.jpg?w=1440&h=612&mode=crop&scale=both&quality=100&anchor=NoFocus&WebsiteVersion=20200219",
    },
    {
      day: 18,
      title: "Love Came Down",
      url: "https://youtu.be/zIr5th0d44Y?list=PLSvzsX4wJ8Gw",
      description: "Enjoy another Christina Rosetti Christmas Carol called Love Came Down at Christmas.",
      previewImage: "https://southofwatford.org/wp-content/uploads/2020/12/xmas-love-came-down-marg-tarrant.jpg",
    },
    {
      day: 19,
      title: "A Goose fit for a Cratchit",
      url: "https://youtu.be/3dDEkK_QHD0?si=UMOYAdSb9xwe5aUt",
      description: "Learn how to make a Dickens-accurate Christmas Goose.",
      previewImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBEzfFwtlAxskWh-F5rj5QpCFhLNP8I1iXhArB6jyixw&s=10",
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


