export const contactEmail = "k@ousha.co";

export const currentRole = {
  company: "OpenAI",
  companyUrl: "https://openai.com/",
  position: "Member of Technical Staff",
  duration: "11/2025 – Present",
};

export const currentRoleLabel = `${currentRole.position} at ${currentRole.company}`;

export type ResearchEntry = {
  id: string;
  title: string;
  pageTitle?: string;
  type: string;
  date?: string;
  tags?: string[];
  summary: string;
  teaser?: string;
  authors?: string;
  links: Record<string, string | undefined>;
  note?: string;
  questions?: string[];
  plot?: string | number[];
  previewOnly?: boolean;
};

export function visibleResearch(entries: ResearchEntry[]) {
  return entries.filter(
    (entry) => !entry.previewOnly || process.env.NODE_ENV === "development",
  );
}
