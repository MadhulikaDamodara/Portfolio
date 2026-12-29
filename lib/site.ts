import type { Metadata } from "next";

// Site-wide settings. The production URL comes from the environment so no domain is hard-coded
// before it is confirmed. Set NEXT_PUBLIC_SITE_URL (e.g. in Netlify → Environment variables) to enable
// canonical URLs, og:url and absolute sitemap entries.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");

export const SITE_NAME = "D.L. Madhulika Portfolio";
export const SITE_TITLE = "D.L. Madhulika | Software Engineering & Applied AI Portfolio";

export const PERSON = {
  name: "Damodara Lakshmi Madhulika",
  shortName: "D.L. Madhulika",
  email: "lakshmimadhulikadamodara@gmail.com",
  linkedin: "https://www.linkedin.com/in/damodara-lakshmi-madhulika-402532324/",
  github: "https://github.com/MadhulikaDamodara",
  // Self-hosted, optimised copy of the original portrait (1254×1254 WebP); the JPEG is for social previews.
  portrait: "/portrait.webp",
  portraitOg: "/portrait-og.jpg",
};

// Canonical URL and social preview for one page. Next.js replaces nested metadata objects such as
// `openGraph` wholesale instead of merging them, so each shareable page declares its own complete set
// here rather than inheriting the homepage's from the root layout. Absolute URLs (canonical, og:url,
// preview image) are only emitted once NEXT_PUBLIC_SITE_URL is configured.
export function pageMetadata({ title, description, path, type = "website" }: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile";
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  return {
    ...(SITE_URL ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title,
      description,
      type,
      siteName: SITE_NAME,
      ...(SITE_URL ? { url: path, images: [{ url: PERSON.portraitOg, width: 800, height: 800, alt: `Portrait of ${PERSON.name}` }] } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
      ...(SITE_URL ? { images: [PERSON.portraitOg] } : {}),
    },
  };
}
