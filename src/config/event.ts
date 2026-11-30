// Every public fact about the event lives here. Values marked TODO are
// placeholders the team still has to confirm before the site goes live.

export const event = {
  name: "Makeathon 9.0",
  shortName: "Makeathon",
  edition: "9.0",
  host: "Microsoft Learn Student Chapter",
  institute: "Thapar Institute of Engineering and Technology",
  hostShort: "MLSC",
  venue: "Thapar Institute of Engineering and Technology",
  city: "Patiala, Punjab",
  startISO: "2027-01-30T09:00:00+05:30",
  endISO: "2027-01-31T18:00:00+05:30",
  durationLabel: "24 hours",
  dateLabel: "30 and 31 January 2027",
  // The day applications opened on Devfolio.
  releaseLabel: "1 December 2026",
  releaseISO: "2026-12-01T00:00:00+05:30",
  // Our travel guide to the campus. Every mention of the institute links here.
  reachUrl: "/reach",
  // Chapter inbox from mlsctiet.com. MLH asks for a shared inbox for hacker questions.
  email: "msc@thapar.edu",
  sponsorEmail: "msc@thapar.edu",
  // Devfolio slug for the event overview link.
  devfolioSlug: process.env.NEXT_PUBLIC_DEVFOLIO_SLUG || "makeathon-9",
  devfolioUrl: "https://makeathon-9.devfolio.co/overview",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://makeathon9.mlsctiet.com",
} as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/mlsc_tiet" },
  { label: "Linktree", href: "https://linktr.ee/MLSCTIET" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/microsoft-learn-student-chapter",
  },
] as const;

export const faqs: { q: string; a: string }[] = [
  {
    q: "What is a hackathon?",
    a: "A hackathon is an event where students build an app, website, game or hardware project together over a short stretch of time. There is no malicious hacking involved.",
  },
  {
    q: `Is ${event.name} free to attend?`,
    a: "Yes. Food is provided for the duration of the event, and there will be swag and prizes.",
  },
  {
    q: "Where is it? Is it in person?",
    a: `In person, at ${event.venue}, ${event.city}. We will publish the exact building and a campus map closer to the event.`,
  },
  {
    q: "Who can attend? Do I need experience?",
    a: "Any student can apply. The event is beginner friendly, with workshops and mentors to help you while you build. Attendees must be a student of a recognised university/institution.",
  },
  {
    q: "How big can my team be?",
    a: "Teams have 2 to 4 people.",
  },
  {
    q: "When can we start working on our project?",
    a: "Not before the opening ceremony. You may come with ideas, but you cannot start coding or bring a previous project. Open source frameworks are fine if you credit them in your README.",
  },
  {
    q: "Is accommodation available?",
    a: "Accommodation will be available at the venue, and optionally on a paid per-day basis.",
  },
  {
    q: "Are there travel reimbursements?",
    a: "We are not able to offer travel reimbursements at this time.",
  },
  {
    q: "What should I bring?",
    a: "Your laptop, charger, college ID, headphones, a water bottle and anything that helps you rest, such as a pillow or a blanket.",
  },
  {
    q: "Is there a code of conduct?",
    a: `Yes. ${event.name} is an official Major League Hacking (MLH) Member Event, and every attendee, mentor, judge, sponsor and organiser follows the MLH Code of Conduct, linked at the bottom of this page.`,
  },
  {
    q: "Will there be photos and videos?",
    a: `Yes. Photos and videos are taken throughout ${event.name} by the organisers and by Major League Hacking (MLH), and may be published on websites and social media. By attending, you agree to being photographed and recorded.`,
  },
];
