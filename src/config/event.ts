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
  // MLH: tell visitors when to check back for more information.
  // Confirmed by Ishjaap Singh (EB, MLSC) on 7 Nov 2026.
  releaseLabel: "15 December 2026",
  // Chapter inbox from mlsctiet.com. MLH asks for a shared inbox for hacker questions.
  email: "msc@thapar.edu",
  sponsorEmail: "msc@thapar.edu",
  // Devfolio slug: https://makeathon-9.devfolio.co. Devfolio only activates the button
  // once the hackathon is verified and the site URL matches the one in its setup.
  devfolioSlug: process.env.NEXT_PUBLIC_DEVFOLIO_SLUG || "makeathon-9",
  devfolioUrl: "https://makeathon-9.devfolio.co/overview",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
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
    a: "Any student can apply. The event is beginner friendly, with workshops and mentors to help you while you build. Attendees must be at least 13 years old.",
  },
  {
    q: "How big can my team be?",
    a: "Teams have 2 to 5 people. If you do not have a full team yet, we will run a team building session after the opening ceremony.",
  },
  {
    q: "When can we start working on our project?",
    a: "Not before the opening ceremony. You may come with ideas, but you cannot start coding or bring a previous project. Open source frameworks are fine if you credit them in your README.",
  },
  {
    q: "Do I have to stay overnight?",
    a: "No. You can leave and come back whenever you like.",
  },
  {
    q: "What should I bring?",
    a: "Your laptop, charger, college ID, headphones, and anything that helps you rest, such as a pillow or a blanket.",
  },
  {
    q: "Are there travel reimbursements?",
    a: "We are not able to offer travel reimbursements at this time.",
  },
  {
    q: "How do I apply?",
    a: `Applications open on Devfolio on ${event.releaseLabel}. Pre-register below and we will email you the moment they do.`,
  },
  {
    q: "I have a different question.",
    a: `Email us at ${event.email} and the team will get back to you.`,
  },
];
