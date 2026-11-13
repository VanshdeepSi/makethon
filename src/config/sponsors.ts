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
