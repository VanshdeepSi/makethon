// Field options follow the MLH required registration fields:
// https://guide.mlh.com/general-information/managing-registrations/registrations

export const ages = Array.from({ length: 88 }, (_, i) => String(i + 13)); // 13..100

export const levelsOfStudy = [
  "Less than Secondary / High School",
  "Secondary / High School",
  "Undergraduate University (2 year - community college or similar)",
  "Undergraduate University (3+ year)",
  "Graduate University (Masters, Professional, Doctoral, etc)",
  "Code School / Bootcamp",
  "Other Vocational / Trade Program or Apprenticeship",
  "Post Doctorate",
  "Other",
  "I'm not currently a student",
  "Prefer not to answer",
] as const;

export const mlhLinks = {
  // Official URL from https://www.mlh.com/brand-guidelines/ (Resources).
  codeOfConduct: "https://www.mlh.com/code-of-conduct",
  contestTerms: "https://github.com/MLH/mlh-policies/blob/main/contest-terms.md",
  privacyPolicy: "https://github.com/MLH/mlh-policies/blob/main/privacy-policy.md",
} as const;

export const mlhDisclaimer =
  "Makeathon 9.0 is an official Major League Hacking (MLH) Member Event. The 3 checkboxes below relate to that partnership.";

// MLH Trust Badge, 2027 season. Image and link come from the embed code on
// https://www.mlh.com/brand-guidelines/#trust-badge. MLH offers white, black,
// gray, red, blue and yellow; the badge itself must not be redrawn or recoloured.
// MLH recommends placing it at the top right corner of the event site.
const mlhBadgeColor = "white";

export const mlhTrustBadge = {
  href: `https://www.mlh.com/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=${mlhBadgeColor}`,
  src: `https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-${mlhBadgeColor}.svg`,
  alt: "Major League Hacking 2027 Hackathon Season",
} as const;
