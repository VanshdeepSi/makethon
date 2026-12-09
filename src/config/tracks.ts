// Makeathon 9.0 tracks. Set `tracksAreSample` to true to label the list as
// provisional on the site.

export const tracksAreSample = false;

export type Track = {
  id: string;
  name: string;
  blurb: string;
  /** Pixel artwork from the event kit. */
  icon: string;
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
];
