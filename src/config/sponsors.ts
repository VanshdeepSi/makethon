// Makeathon 9.0 sponsors, by tier. Add a sponsor by putting its logo in
// public/sponsors/ and listing it under its tier. Each tier shows every sponsor
// listed, followed by one open "your logo here" tile. The title tier closes once
// it has a sponsor.
//
// Example:
//   sponsors: [{ name: "Acme", logo: "acme.svg", href: "https://acme.com" }],

export type Sponsor = {
  name: string;
  /** File name inside public/sponsors/. */
  logo: string;
  href?: string;
};

export type Tier = {
  id: "title" | "power" | "associate";
  name: string;
  blurb: string;
  price: string;
  /** What the sponsor gets. Each tier also gets everything in the tiers below it. */
  deliverables: string[];
  sponsors: Sponsor[];
};

// Packages and deliverables from MLSC_TIET.pdf, page 6.
// Each tier lists the benefits added to those of the tiers below it.
export const proposal = {
  href: "/documents/MLSC_TIET.pdf",
  filename: "MLSC_TIET.pdf",
  details: "PDF · 9 pages · 7.7 MB",
};

export const tiers: Tier[] = [
  {
    id: "title",
    name: "Title",
    price: "₹75,000",
    blurb: "Brand-led challenges, expert sessions and CSR engagement.",
    deliverables: [
      "Opportunity for CSR engagement at the event",
      "Sponsor-driven problem statements tailored to your brand vision and use cases",
      "Host an expert-led workshop or talk, online or on campus",
    ],
    sponsors: [],
  },
  {
    id: "power",
    name: "Power",
    price: "₹50,000",
    blurb: "Event advertising and promotion across all event media channels.",
    deliverables: [
      "Run advertising material during the main event",
      "Comprehensive brand promotion across all media channels for the event",
      "Access to the student contact database, as outlined in the proposal",
    ],
    sponsors: [],
  },
  {
    id: "associate",
    name: "Associate",
    price: "₹30,000",
    blurb: "Event-wide brand visibility and social media collaboration.",
    deliverables: [
      "Brand logo and name on all event collaterals and the website",
      "Spotlight mentions during opening and closing ceremonies",
      "Brand visibility through organic social reach",
      "Cross-platform social media collaboration across all event handles",
    ],
    sponsors: [],
  },
];

// Figures and contacts supplied in the marketing proposal, pages 3–5 and 9.
export const audience = [
  ["400+", "Hackathon participants"],
  ["16,000+", "Students at TIET"],
  ["20,000+", "Total social media reach"],
  ["4.8/5", "Devfolio rating"],
] as const;

// Chapter Facebook URL from its official website repository; the other
// community URLs are listed on https://linktr.ee/MLSCTIET.
export const socialReach = [
  { id: "facebook", name: "Facebook", reach: "5.3k", href: "https://www.facebook.com/mlsctiet/" },
  { id: "linkedin", name: "LinkedIn", reach: "6.0k", href: "https://www.linkedin.com/company/microsoft-learn-student-chapter/" },
  { id: "instagram", name: "Instagram", reach: "5.3k", href: "https://www.instagram.com/mlsc_tiet/" },
  { id: "discord", name: "Discord", reach: "4.3k", href: "https://discord.gg/hbNeZtS62D" },
] as const;

export const contacts = [
  { name: "Ojasvi Jain", role: "General Secretary", phone: "+91 62845 01914" },
  { name: "Vatsal Gupta", role: "Finance Secretary", phone: "+91 98712 30192" },
  { name: "Rudra Yadav", role: "Joint Secretary", phone: "+91 70234 58736" },
  { name: "Anshika Mangal", role: "Joint Secretary", phone: "+91 73022 73085" },
  { name: "Manya Sabherwal", role: "Marketing & Outreach Secretary", phone: "+91 99881 14455" },
  { name: "Rashi Nagar", role: "Marketing & Outreach Secretary", phone: "+91 73035 97474" },
];

// Portraits extracted from the labeled speaker profiles on proposal page 8.
export const pastSpeakers = [
  ["Aman Dhattarwaal", "Apna College", "aman-dhattarwaal.webp"],
  ["Love Babbar", "CodeHelp", "love-babbar.webp"],
  ["Ajinkya Lohakare", "Ditto Security Innovation", "ajinkya-lohakare.webp"],
  ["Vishwa Mohan", "AIMERZ.ai", "vishwa-mohan.webp"],
  ["Shridhar Mankar", "5 Minutes Engineering", "shridhar-mankar.webp"],
  ["Varun Singla", "Gate Smashers", "varun-singla.webp"],
  ["Sanket Singh", "Meta Platforms", "sanket-singh.webp"],
  ["Pritish Sehzpaul", "Ikarus 3D", "pritish-sehzpaul.webp"],
] as const;
