/*
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  Everything the site shows lives in this file.
 *
 *  To add a new project: copy one of the objects in PROJECTS,
 *  give it a unique `id`, and fill in the fields. Every field
 *  except `id`, `title` and `icon` is optional — sections that
 *  are left out simply don't render.
 *
 *  icon: one of the built-in icon names (see ICONS in app.js:
 *        "pulse", "camera", "folder", "user", "globe", "github",
 *        "bluesky", "instagram", "youtube", "linkedin", "mail", "doc")
 *        OR a path to an image, e.g. "assets/my-project.png".
 * ─────────────────────────────────────────────────────────────
 */

window.PROFILE = {
  name: "Ethan Buranday",
  title: "MBA Candidate · USC Marshall",
  photo: "assets/ethan.jpg",
  bio: [
    "I'm Ethan, an MBA candidate at USC Marshall and a former product engineer. I spent three years building AI tools and running experiments at Allstate, and I'm currently producing and marketing an indie game at USC Games. I'm drawn to work where games, entertainment, and technology meet.",
    "Away from work, I build PCs, run, and play video games across a Steam Deck, a Steam Machine, a PS5, and a gaming PC. I love movies enough that I collect Criterion Blu-rays. I also shoot street photography wherever I go, and you can see my photos on Instagram at <a href=\"https://www.instagram.com/inside_a_pencilcase/\" target=\"_blank\" rel=\"noopener\">@inside_a_pencilcase</a>.",
  ],
  // Shown in the right-click menu, the Start menu and the About Me window.
  contacts: [
    { label: "LinkedIn", value: "linkedin.com/in/ethan-buranday", url: "https://www.linkedin.com/in/ethan-buranday/", icon: "linkedin" },
    { label: "Personal Email", value: "buranday.ethan@gmail.com", url: "mailto:buranday.ethan@gmail.com", icon: "mail", copy: true },
    { label: "School Email", value: "EthanGeoffrey.Buranday.2028@marshall.usc.edu", url: "mailto:EthanGeoffrey.Buranday.2028@marshall.usc.edu", icon: "mail", copy: true },
  ],
};

window.PROJECTS = [
  {
    id: "game-pulse",
    title: "Game Pulse",
    icon: "assets/game-pulse/icon.svg",
    banner: {
      src: "assets/game-pulse/banner.jpg",
      alt: "Game Pulse: Live Hype for Every Game Across Platforms. Weekly recap on Sundays, mid-week update on Wednesdays.",
    },
    tagline: "Live hype for every game across platforms",
    // Remove this `notice` (and the `status` lines on the links) once the site is back up.
    notice: {
      heading: "Game Pulse is temporarily down",
      paragraphs: [
        "The Game Pulse website and its GitHub repository are currently offline because GitHub incorrectly flagged the repository. I'm working with GitHub Customer Support to resolve it, and the site will be back up once they've dealt with it. In the meantime, the Bluesky account is still active.",
      ],
    },
    oneLiner:
      "A live dashboard that ranks the 100 most talked-about games right now, using player and viewer numbers from Steam, Twitch, Kick and YouTube.",
    links: [
      {
        label: "Website",
        url: "https://gamepulsehq.github.io/",
        icon: "globe",
        status: "Temporarily down until GitHub fixes it",
        description: "The live Game Pulse dashboard: the top 100 games ranked by trend score, refreshed every 30 minutes.",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/gamepulsehq/gamepulsehq.github.io",
        icon: "github",
        status: "Temporarily down until GitHub fixes it",
        description: "The source code: the Python data collector, the React front end and the GitHub Actions workflow that publishes it.",
      },
      {
        label: "Bluesky Account",
        url: "https://bsky.app/profile/gamepulsehq.bsky.social",
        icon: "bluesky",
        description: "The companion account that automatically posts a weekly recap every Sunday and a mid-week update every Wednesday.",
      },
    ],
    sections: [
      {
        heading: "Why I built this",
        paragraphs: [
          "Marketers and players had no single place to see which games were trending across the major platforms. To get the full picture, they had to check Steam, Twitch, Kick and YouTube one by one and compare the numbers themselves. I built Game Pulse to close that gap: it brings live data from all four platforms together into one ranked view, so anyone can see what's hot right now at a glance.",
        ],
      },
      {
        heading: "Summary",
        paragraphs: [
          "Game Pulse tracks what people are playing and watching across Steam, Twitch, Kick and YouTube, and turns it into one ranked list of the top 100 games, updated every 30 minutes. Each game gets a 0–100 trend score based on how big its audience is on every platform and how fast it's growing. It also shows each game's top live streamers, where in the world it's popular, reviews and buzz. A companion Bluesky account posts weekly and mid-week recaps automatically.",
        ],
      },
      {
        heading: "Full description",
        paragraphs: [
          "Game Pulse answers a simple question: which games have the most hype right now? Steam shows how many people are playing, while Twitch, Kick and YouTube show how many are watching, but no single site puts those numbers side by side. Game Pulse pulls them together every 30 minutes and ranks the top 100 games with a single trend score.",
          "The score rewards games that are big everywhere, gives credit to games that dominate one platform, and adds momentum for games that are surging. A \"How ranking works\" page explains the formula in plain language, and you can take apart any game's score with the latest numbers.",
          "Each game's page adds context: the biggest live streamers on each platform, Steam reviews, Metacritic scores, genres, Bluesky buzz, and \"Big in\" badges showing the countries and language communities where a game is unusually popular. The Game Pulse Bluesky account posts a weekly recap every Sunday, including a streamer of the week, and a mid-week update every Wednesday. Both are generated and posted automatically.",
          "The site runs entirely on free tiers. A scheduled GitHub Actions workflow collects the data, builds a static snapshot and publishes it to GitHub Pages, while staying within each platform's free API limits.",
        ],
      },
      {
        heading: "Key features",
        items: [
          "<b>Cross-platform ranking:</b> the top 100 games scored 0–100 from Steam players and Twitch, Kick and YouTube viewers.",
          "<b>Momentum labels:</b> Surging, Rising, Steady, Cooling and New, based on audience change over the last hour.",
          "<b>Top streamers:</b> the biggest live channel for each game on every streaming platform.",
          "<b>\"Big in\" badges:</b> regional popularity from Steam top-seller charts in 10 countries and the languages of live streams.",
          "<b>Transparent scoring:</b> a \"How ranking works\" page with a live score breakdown for any game.",
          "<b>Automated Bluesky recaps:</b> weekly and mid-week posts, plus a streamer of the week.",
          "<b>Extras:</b> search, platform filters, card and table views, light and dark themes, CSV export, and a What's New changelog.",
        ],
      },
      {
        heading: "Interesting challenges",
        items: [
          "<b>Matching games across platforms:</b> each platform names games differently (\"GTA VI\" vs. \"Grand Theft Auto VI (GTA)\"). Name cleanup, an alias list and an automatic duplicate check keep each game to a single entry.",
          "<b>A fair score across very different audiences:</b> audiences are compared on a log scale, so the game at #50 still registers next to #1. Games that aren't sold on Steam aren't marked down for missing Steam numbers.",
          "<b>Running for free:</b> caching, a daily YouTube budget and a self-restarting scheduler keep updates on time while staying inside free API limits.",
          "<b>Honest regional data:</b> no platform publishes player counts by country, so the \"Big in\" badges use sales charts and stream languages, and the site labels them as exactly that.",
        ],
      },
    ],
    builtWith: [
      "Python (FastAPI)", "React", "TypeScript", "Vite", "GitHub Actions", "GitHub Pages",
      "Steam Web API", "Twitch Helix API", "Kick API", "YouTube Data API", "SteamSpy", "RAWG", "Bluesky (AT Protocol)",
    ],
  },

  {
    id: "headspace",
    title: "Headspace",
    icon: "assets/headspace/icon.png",
    tagline: "Whose eyes are you living in?",
    oneLiner:
      "An experimental psychological game about identity, perception, and the versions of ourselves that exist in someone else's gaze.",
    links: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/headspacegame/",
        icon: "instagram",
        description: "The game's Instagram account, which I created and plan content for.",
      },
      {
        label: "YouTube",
        url: "https://www.youtube.com/@headspace_game",
        icon: "youtube",
        description: "The game's YouTube channel, which I created and plan content for.",
      },
    ],
    sections: [
      {
        heading: "My role",
        items: [
          "<b>Title:</b> Associate Producer & Marketing Strategist",
          "<b>Project:</b> USC Games MFA indie game",
          "<b>Dates:</b> September 2026 – Present",
          "<b>Team:</b> 25 members",
          "<b>Status:</b> In development, planned for early 2027",
        ],
      },
      {
        heading: "Producer work",
        items: [
          "<b>Team coordination:</b> help organize meetings between the director and the engineering, tech art and development teams, and facilitate Friday standups.",
          "<b>Clear next steps:</b> document decisions and action items after each standup, so every discipline knows its next deliverable.",
          "<b>Shoots:</b> help organize the motion capture and live-action filming sessions.",
          "<b>Release timeline:</b> help plan the timeline to release, maintain the milestone plan in Notion, and re-scope work as priorities shift.",
        ],
      },
      {
        heading: "Marketing work",
        items: [
          "<b>Brand:</b> presented the game's brand positioning, slogan and logo.",
          "<b>Market research:</b> analyzed 5 comparable indie games to help define the target players and positioning.",
          "<b>Social channels:</b> created the game's Instagram and YouTube channels.",
          "<b>Content plan:</b> planned the content for those channels, with Instagram built on 3 creative content pillars.",
          "<b>Festivals:</b> created a plan for submitting the game to game and film festivals.",
        ],
      },
    ],
    gallery: [
      { src: "assets/headspace/logo-dark.png", caption: "Logo, dark version", alt: "Headspace logo: a white line-drawn eye with a small figure standing in the pupil, on black" },
      { src: "assets/headspace/logo-light.png", caption: "Logo, light version", alt: "Headspace logo: a black line-drawn eye with a small figure standing in the pupil, on white" },
      { src: "assets/headspace/meet-the-team-ethan.webp", caption: "\"Meet the Team\" post", alt: "Headspace Meet the Team post: Ethan Geoffrey Buranday, Associate Producer and Marketing Strategist" },
    ],
  },

  {
    id: "inside-a-pencilcase",
    title: "@inside_a_pencilcase",
    icon: "camera",
    tagline: "Street photography, wherever I go",
    links: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/inside_a_pencilcase/",
        icon: "instagram",
        description: "My street photography account, with photos from the places I visit.",
      },
    ],
    sections: [
      {
        heading: "Why I made this",
        paragraphs: [
          "Whenever I visit a museum, I gravitate toward the photography gallery and dream of taking pictures that mean as much as the ones on the wall. I love technology and I love art, and photography brings the two together. This page is where I get to share that.",
        ],
      },
    ],
  },
];
