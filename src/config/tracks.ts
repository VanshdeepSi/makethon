// Makeathon 9.0 tracks. Set `tracksAreSample` to true to label the list as
// provisional on the site.

export const tracksAreSample = false;

export type Track = {
  id: string;
  name: string;
  blurb: string;
  ideas: string[];
  /** Pixel artwork from the event kit. */
  icon: string;
};

export const tracks: Track[] = [
  {
    id: "health",
    name: "HealthTech",
    blurb: "Make care easier to reach, track or understand.",
    ideas: ["Symptom triage in local languages", "A calmer way to manage medicines"],
    icon: "heart",
  },
  {
    id: "finance",
    name: "Finance",
    blurb: "Make money simpler, safer or fairer for students and small businesses.",
    ideas: ["Split bills without the spreadsheet", "Fraud alerts that people understand"],
    icon: "folder",
  },
  {
    id: "ai",
    name: "AI / Agents",
    blurb: "Put models to real work as assistants, agents and tools.",
    ideas: ["A study buddy that plans your week", "An agent that files the boring forms"],
    icon: "terminal",
  },
  {
    id: "space",
    name: "Space & Defence Tech",
    blurb: "Build for satellites, drones, navigation and the systems that keep people safe.",
    ideas: ["Satellite data for flood or crop maps", "Drone and sensor tools for disaster response"],
    icon: "rocket",
  },
  {
    id: "open",
    name: "Open Innovation",
    blurb: "Anything else that is useful, bold or fun to build.",
    ideas: ["Hardware hacks", "Games, tools, and the idea nobody expected"],
    icon: "lightbulb",
  },
  {
    id: "sponsor",
    name: "Sponsor Track",
    blurb: "Build on a partner's platform and take on the challenge they set.",
    ideas: ["Put a partner's API, model or tool at the core", "Challenges are set by our sponsors"],
    icon: "big_star_yellow",
  },
];
