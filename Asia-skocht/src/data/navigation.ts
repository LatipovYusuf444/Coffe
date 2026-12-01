export const sectionIds = ["home", "products", "about", "quality", "advantages", "pricing", "faq", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
