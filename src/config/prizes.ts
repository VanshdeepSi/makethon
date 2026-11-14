// Prize pool, as listed on Devfolio (https://makeathon-9.devfolio.co/prizes).
// Amounts are in US dollars. Update here when Devfolio changes.

export type PodiumPrize = {
  place: 1 | 2 | 3;
  title: string;
  /** Sets the bar height, relative to the other places in the group. */
  value: number;
  /** What is shown on the bar: an amount or a reward. */
  display: string;
};

export type Award = {
  title: string;
  amount?: number;
  reward?: string;
  /** "Open" prizes accept any project, not only a particular track. */
  open?: boolean;
};

export type PrizeGroup = {
  id: string;
  name: string;
  role: "Organizer" | "Partner";
  /** Total value of this group's prizes, in USD. */
  upTo: number;
  /** How the prizes are paid out. */
  payout: "Cash" | "Credits" | "Memberships";
  /** Logo in public/, or initials for a monogram. */
  logo?: string;
  monogram?: string;
  tagline?: string;
  about?: string;
  podium?: PodiumPrize[];
  awards?: Award[];
  note?: string;
};

export const prizeGroups: PrizeGroup[] = [
  {
    id: "organizer",
    name: "Makeathon 9.0",
    role: "Organizer",
    upTo: 1200,
    payout: "Cash",
    logo: "/brand/mlsc-logo.png",
    tagline: "Cash prizes, open to every team, whatever you build.",
    podium: [
      { place: 1, title: "Winner", value: 500, display: "$500" },
      { place: 2, title: "First runner-up", value: 350, display: "$350" },
      { place: 3, title: "Second runner-up", value: 200, display: "$200" },
    ],
    awards: [
      { title: "Innovation Award", amount: 75, open: true },
      { title: "Best First Year Hack", amount: 75, open: true },
    ],
  },
  {
    id: "adaption",
    name: "Adaption",
    role: "Partner",
    upTo: 5000,
    payout: "Credits",
    monogram: "Ad",
    tagline: "In-kind AI partner",
    about:
      "Adaption is a frontier AI lab that lets anyone train their own AI model in a few hours, starting from their own data or just a description of what they need.",
    awards: [{ title: "Best Use of Adaption", amount: 5000, reward: "In-kind credits" }],
  },
  {
    id: "codecrafters",
    name: "CodeCrafters",
    role: "Partner",
    upTo: 6300,
    payout: "Memberships",
    monogram: "CC",
    tagline: "VIP memberships for the top three teams",
    podium: [
      { place: 1, title: "Winner", value: 24, display: "2-year VIP" },
      { place: 2, title: "First runner-up", value: 12, display: "1-year VIP" },
      { place: 3, title: "Second runner-up", value: 6, display: "6-month VIP" },
    ],
    note: "VIP is worth $360 a year and unlocks every challenge. Each member of each winning team gets one.",
  },
];

export const prizePool = prizeGroups.reduce((sum, g) => sum + g.upTo, 0);

/** Prizes paid in cash (the organizer's), as opposed to credits or memberships. */
export const cashPrize = prizeGroups.filter((g) => g.payout === "Cash").reduce((sum, g) => sum + g.upTo, 0);

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
