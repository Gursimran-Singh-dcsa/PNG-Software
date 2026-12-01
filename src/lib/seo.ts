import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = {
  /** Full title as it should appear in search results and share cards (aim for 30–60 characters). */
  title: string;
  /** 55–200 characters. */
  description: string;
  /** Route path with trailing slash, e.g. "/about/". */
  path: string;
  article?: { publishedTime: string; author: string; section: string };
  /** Page-specific share image (1200×630 PNG path under /public, or a full URL); defaults to the site-wide one. */
  image?: { path: string; alt: string };
};

const shareImage = {
  url: `${site.url}/og-image.png`,
  width: 1200,
  height: 630,
  alt: `${site.name} — websites, AI and digital marketing`,
};

/**
 * One place that builds every page's title, description, canonical URL, Open Graph
 * (Facebook, LinkedIn, WhatsApp, Pinterest) and Twitter/X card tags, so no page ships
 * with a missing tag. URLs are absolute and already include the GitHub Pages sub-path.
 */
export function pageMetadata({ title, description, path, article, image }: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  const share = image
    ? { ...shareImage, url: /^https?:/.test(image.path) ? image.path : `${site.url}${image.path}`, alt: image.alt }
    : shareImage;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      images: [share],
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedTime,
            authors: [article.author],
            section: article.section,
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: share.url, alt: share.alt }],
    },
  };
}
