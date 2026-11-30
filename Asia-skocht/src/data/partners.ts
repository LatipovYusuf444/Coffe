/**
 * Partner logos. Intentionally empty — add entries ONLY with real, approved logos:
 * { name: "Company", logo: "/images/partners/company.svg", url?: "https://..." }
 */
export interface Partner {
  name: string;
  logo: string;
  url?: string;
}
export const partners: Partner[] = [];
