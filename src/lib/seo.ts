import type { Metadata } from "next";
import { currentRoleLabel } from "./profile";

export const origin = "https://www.koushatalebian.com";
export const author = "Kousha Talebian";
export const portrait = `${origin}/kousha.webp`;
export const siteTitle = `${author} | ${currentRoleLabel}`;

interface PageInfo {
  path: string;
  title: string;
  description: string;
  image?: string;
}

export function pageMetadata({
  path,
  title,
  description,
  image = portrait,
}: PageInfo): Metadata {
  const url = new URL(path, origin).href;
  const fullTitle = path === "/" ? title : `${title} | ${author}`;
  const images = [{ url: image, alt: image === portrait ? author : title }];

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      siteName: author,
      locale: "en_CA",
      url,
      images,
    },
    twitter: {
      card: image === portrait ? "summary" : "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
