// Makeathon 9.0 tracks. Set `tracksAreSample` to true to label the list as
// provisional on the site.

export const tracksAreSample = false;

export type Track = {
  id: string;
  name: string;
  blurb: string;
  /** Fuller text for the track library; the homepage card shows the blurb. */
  about?: string[];
  /** Pixel artwork in public/pixel. */
  icon: string;
  /** Set on challenges run by a partner; they are listed after the main tracks. */
  partner?: "MLH";
  /** Where to sign up or read the docs. */
  start?: { label: string; href: string };
};

export const tracks: Track[] = [
  {
    id: "health",
    name: "HealthTech",
    blurb: "Make care easier to reach, track or understand.",
    icon: "heart",
  },
  {
    id: "finance",
    name: "Finance",
    blurb: "Make money simpler, safer or fairer for students and small businesses.",
    icon: "folder",
  },
  {
    id: "ai",
    name: "AI / Agents",
    blurb: "Put models to real work as assistants, agents and tools.",
    icon: "terminal",
  },
  {
    id: "space",
    name: "Space & Defence Tech",
    blurb: "Build for satellites, drones, navigation and the systems that keep people safe.",
    icon: "rocket",
  },
  {
    id: "open",
    name: "Open Innovation",
    blurb: "Anything else that is useful, bold or fun to build.",
    icon: "lightbulb",
  },
  {
    id: "sponsor",
    name: "Sponsor Track",
    blurb: "Build on a partner's platform and take on the challenge they set.",
    icon: "big_star_yellow",
  },
  {
    id: "gemini",
    name: "Best Use of Gemini API",
    blurb: "Build an AI-powered app with Google's Gemini API.",
    about: [
      "Build an AI-powered app with Google's Gemini API.",
      "Try a chatbot that gives personalised advice, a research paper summariser, or a generator for code, scripts or music.",
    ],
    icon: "gemini",
    partner: "MLH",
    start: { label: "Start with Gemini", href: "https://mlh.link/gemini-quickstart" },
  },
  {
    id: "vultr",
    name: "Best Use of Vultr",
    blurb: "Run your project on Vultr's cloud. Free credits when you sign up.",
    about: [
      "Run your project on Vultr's cloud, using one-click deployment, scalable compute or cloud GPUs for AI apps.",
      "You get free credits when you sign up.",
    ],
    icon: "vultr",
    partner: "MLH",
    start: { label: "Start with Vultr", href: "https://mlh.link/vultr" },
  },
  {
    id: "solana",
    name: "Best Use of Solana",
    blurb: "Build an app that benefits from Solana's fast, near-free transactions.",
    about: [
      "Build an app that benefits from Solana's fast, near-free transactions.",
      "Try a game, social app, trading or lending platform, or a supply chain, identity or payments prototype.",
    ],
    icon: "solana",
    partner: "MLH",
    start: { label: "Start with Solana", href: "https://mlh.link/solana" },
  },
  {
    id: "entire",
    name: "Best Use of Entire",
    blurb: "Build a smarter AI coding workflow on a Git platform for people and agents.",
    about: [
      "Use Entire, a Git platform for people and AI agents working together, to build a smarter AI coding workflow.",
      "To qualify, use as many of these as you can: Sessions (resumable agent checkpoints), Graph (a map of your codebase) and Brain (project knowledge agents can query).",
      "Judges look for smooth human-AI collaboration, clean code history and measurable token savings.",
    ],
    icon: "entire",
    partner: "MLH",
    start: { label: "Start with Entire", href: "https://mlh.link/entire" },
  },
  {
    id: "mastra",
    name: "Best Use of Mastra",
    blurb: "Build AI agents that keep state and take real actions, in TypeScript.",
    about: [
      "Use the Mastra TypeScript framework to build AI agents that keep state and take real actions, not a thin wrapper around one prompt.",
      "Try a research assistant, a self-healing DevOps agent, a browser agent or a multi-model orchestrator.",
    ],
    icon: "mastra",
    partner: "MLH",
    start: { label: "Start with Mastra", href: "https://mlh.link/mastra" },
  },
];

export const mainTracks = tracks.filter(track => !track.partner);
export const mlhTracks = tracks.filter(track => track.partner === "MLH");
