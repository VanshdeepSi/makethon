// Condensed from the official event flow (AE1). Start and end rows are joined
// into one entry, and entries are grouped into four parts of the event.

export type TimelineEntry = {
  time: string;
  title: string;
  note?: string;
  /** The moments no team can miss; highlighted on the page. */
  key?: boolean;
};

export type TimelineStage = {
  id: "morning" | "afternoon" | "night" | "finale";
  day: string;
  name: string;
  entries: TimelineEntry[];
};

export const timeline: TimelineStage[] = [
  {
    id: "morning",
    day: "Sat 30 Jan",
    name: "Press start",
    entries: [
      { time: "9:00–10:15 AM", title: "Check-in", note: "Mandatory for everyone", key: true },
      { time: "10:30 AM", title: "Opening ceremony" },
      { time: "11:00 AM", title: "Hacking starts", key: true },
    ],
  },
  {
    id: "afternoon",
    day: "Sat 30 Jan",
    name: "Build mode",
    entries: [
      { time: "12:30–1:45 PM", title: "Lunch" },
      { time: "2:30 PM", title: "Checkpoint 1", note: "Idea discussion" },
      { time: "5:00–6:30 PM", title: "Google AI Studio Workshop" },
      { time: "7:00–8:30 PM", title: "Dinner" },
    ],
  },
  {
    id: "night",
    day: "Sat night",
    name: "Night shift",
    entries: [
      { time: "9:00 PM", title: "Checkpoint 2", note: "Mentorship" },
      { time: "11:00 PM–5:00 AM", title: "Rest break" },
      // The event flow says "Sat 12:00 PM"; the organisers confirmed it means midnight.
      { time: "12:00 AM", title: "Mini event", note: "Midnight snack at 12:30" },
    ],
  },
  {
    id: "finale",
    day: "Sun 31 Jan",
    name: "Final level",
    entries: [
      { time: "7:00–8:00 AM", title: "Breakfast" },
      { time: "9:30 AM", title: "Submission deadline", key: true },
      { time: "10:30 AM", title: "Final judging" },
      { time: "1:00–2:30 PM", title: "Lunch" },
      { time: "3:00–4:00 PM", title: "Closing ceremony", key: true },
    ],
  },
];
