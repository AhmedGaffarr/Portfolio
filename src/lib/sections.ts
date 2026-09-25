/** Page sections in scroll order — drives the navbar and section anchors. */
export const sectionIds = [
  "home",
  "about",
  "education",
  "skills",
  "experience",
  "services",
  "projects",
  "achievements",
  "testimonials",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];
