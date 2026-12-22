// Audience figures supplied in the marketing proposal.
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

// Sponsors and partners of Makeathon 9.0, in the same tiers as the Devfolio page.
// Logos sit on white tiles; files are in public/sponsors/current (Devfolio's is in public/brand).
export const currentSponsors = [
  { tier: "Official Event Partner", sponsors: [{ name: "Major League Hacking", logo: "/sponsors/current/mlh.webp", href: "https://mlh.io" }] },
  { tier: "Power Sponsor", sponsors: [{ name: "Adaption", logo: "/sponsors/current/adaption.webp", href: "https://adaptionlabs.ai" }] },
  {
    tier: "Associate Sponsors",
    sponsors: [
      { name: "LangFuse", logo: "/sponsors/current/langfuse.webp", href: "https://langfuse.com/" },
      { name: "CodeCrafters", logo: "/sponsors/current/codecrafters.webp", href: "https://codecrafters.io" },
      { name: "Probe0", logo: "/sponsors/current/probe0.webp", href: "https://probe0.xyz" },
      { name: "n8n", logo: "/sponsors/current/n8n.svg", href: "https://n8n.io" },
    ],
  },
  { tier: "Official Platform Sponsor", sponsors: [{ name: "Devfolio", logo: "/brand/devfolio-dark.svg", href: "https://devfolio.co" }] },
  { tier: "Official Hydration Partner", sponsors: [{ name: "Mania Juices", logo: "/sponsors/current/mania-juices.webp", href: "https://maniajuices.com" }] },
  { tier: "Official Media Partner", sponsors: [{ name: "eventopia.in", logo: "/sponsors/current/eventopia.webp", href: "https://eventopia.in" }] },
] as const;
