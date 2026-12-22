const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export type PodiumPrize = {
  place: 1 | 2 | 3;
  title: string;
  display: string;
};

export type Award = {
  title: string;
  reward?: string;
  /** "Open" prizes accept any project, not only a particular track. */
  open?: boolean;
};

export type PrizeGroup = {
  id: string;
  name: string;
  role: "Organizer" | "Partner";
  /** How the prizes are paid out. */
  payout: "Cash" | "Credits" | "Memberships" | "Prizes";
  /** Logo in public/, or initials for a monogram. */
  logo?: string;
  /** The logo already spells the name, so the prizes page shows it alone. */
  logoIsName?: boolean;
  monogram?: string;
  tagline?: string;
  about?: string;
  podium?: PodiumPrize[];
  awards?: Award[];
  note?: string;
};

const cashAwards = [
  { place: 1, title: "Winner", amount: 50_000 },
  { place: 2, title: "First runner-up", amount: 30_000 },
  { place: 3, title: "Second runner-up", amount: 20_000 },
] as const;

const specialAwards = [
  { title: "Innovation Award", amount: 10_000 },
  { title: "Best Hack Award", amount: 10_000 },
];

export const cashPool = rupees(
  [...cashAwards, ...specialAwards].reduce((total, award) => total + award.amount, 0),
);

export const prizeGroups: PrizeGroup[] = [
  {
    id: "organizer",
    name: "Makeathon 9.0",
    role: "Organizer",
    payout: "Cash",
    logo: "/brand/mlsc-logo.png",
    tagline: "Cash prizes, open to every team, whatever you build.",
    podium: cashAwards.map(({ place, title, amount }) => ({ place, title, display: rupees(amount) })),
    awards: specialAwards.map(({ title, amount }) => ({ title, reward: rupees(amount) })),
  },
  {
    id: "adaption",
    name: "Adaption",
    role: "Partner",
    payout: "Credits",
    logo: "/sponsors/current/adaption-mark.webp",
    tagline: "In-kind AI partner",
    about:
      "Adaption is a frontier AI lab that lets anyone train their own AI model in a few hours, starting from their own data or just a description of what they need.",
    awards: [{ title: "Best Use of Adaption", reward: "In-kind credits" }],
  },
  {
    id: "codecrafters",
    name: "CodeCrafters",
    role: "Partner",
    payout: "Memberships",
    logo: "/sponsors/current/codecrafters-mark.webp",
    tagline: "VIP memberships for the top three teams",
    podium: [
      { place: 1, title: "Winner", display: "2-year VIP" },
      { place: 2, title: "First runner-up", display: "1-year VIP" },
      { place: 3, title: "Second runner-up", display: "6-month VIP" },
    ],
    note: "VIP unlocks every challenge. Each member of each winning team gets one.",
  },
  {
    // From the Makeathon 9.0 prize listing. Mastra's prize is still to be announced.
    id: "mlh",
    name: "MLH",
    role: "Partner",
    payout: "Prizes",
    logo: "/sponsors/mlh.svg",
    logoIsName: true,
    tagline: "A prize for the best use of each partner technology",
    awards: [
      { title: "Best Use of Gemini API", reward: "Kreo mechanical keyboards" },
      { title: "Best Use of Vultr", reward: "DIY Robo Kits" },
      { title: "Best Use of Solana", reward: "Unruggable hardware wallets" },
      { title: "Best Use of Entire", reward: "Mini portable projectors" },
      { title: "Best Use of Mastra", reward: "To be announced" },
    ],
    note: "Prizes go to every member of the winning team.",
  },
];
