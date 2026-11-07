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
  codeOfConduct:
    "https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md",
  contestTerms: "https://github.com/MLH/mlh-policies/blob/main/contest-terms.md",
  privacyPolicy: "https://github.com/MLH/mlh-policies/blob/main/privacy-policy.md",
} as const;

export const mlhDisclaimer =
  "We are currently in the process of partnering with Major League Hacking (MLH). The 3 checkboxes below relate to that partnership. Your information will only be shared with MLH once the partnership is confirmed.";
