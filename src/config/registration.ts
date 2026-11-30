// MLH links and the trust badge.

export const mlhLinks = {
  // Official URL from https://www.mlh.com/brand-guidelines/ (Resources).
  codeOfConduct: "https://www.mlh.com/code-of-conduct",
  contestTerms: "https://github.com/MLH/mlh-policies/blob/main/contest-terms.md",
  privacyPolicy: "https://github.com/MLH/mlh-policies/blob/main/privacy-policy.md",
} as const;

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
