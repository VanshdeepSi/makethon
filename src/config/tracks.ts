// Makeathon 9.0 tracks. Set `tracksAreSample` to true to label the list as
// provisional on the site.

export const tracksAreSample = false;

export type Track = {
  id: string;
  name: string;
  blurb: string;
  ideas: string[];
  /** Stroke paths on a 24×24 grid. */
  icon: string;
};

export const tracks: Track[] = [
  {
    id: "health",
    name: "HealthTech",
    blurb: "Make care easier to reach, track or understand.",
    ideas: ["Symptom triage in local languages", "A calmer way to manage medicines"],
    icon: "M3 12h4l2-5 4 10 2-5h6",
  },
  {
    id: "finance",
    name: "Finance",
    blurb: "Make money simpler, safer or fairer for students and small businesses.",
    ideas: ["Split bills without the spreadsheet", "Fraud alerts that people understand"],
    icon: "M4 20h16M6 16v-4M10 16V8M14 16v-6M18 16V5",
  },
  {
    id: "ai",
    name: "AI / Agents",
    blurb: "Put models to real work as assistants, agents and tools.",
    ideas: ["A study buddy that plans your week", "An agent that files the boring forms"],
    icon: "M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z",
  },
  {
    id: "space",
    name: "Space & Defence Tech",
    blurb: "Build for satellites, drones, navigation and the systems that keep people safe.",
    ideas: ["Satellite data for flood or crop maps", "Drone and sensor tools for disaster response"],
    icon: "M12 2c3 2.5 4.5 6 4.5 10L12 17l-4.5-5C7.5 8 9 4.5 12 2ZM9 14l-3 3 1 4 3-2M15 14l3 3-1 4-3-2M12 9h.01",
  },
  {
    id: "open",
    name: "Open Innovation",
    blurb: "Anything else that is useful, bold or fun to build.",
    ideas: ["Hardware hacks", "Games, tools, and the idea nobody expected"],
    icon: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3Z",
  },
  {
    id: "sponsor",
    name: "Sponsor Track",
    blurb: "Build on a partner's platform and take on the challenge they set.",
    ideas: ["Put a partner's API, model or tool at the core", "Challenges are set by our sponsors"],
    icon: "M12 3l2.6 5.6 6 .7-4.5 4 1.3 6L12 16.4l-5.4 2.9 1.3-6-4.5-4 6-.7L12 3Z",
  },
];
