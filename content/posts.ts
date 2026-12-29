// Technical write-ups. Add entries here only for posts that have actually been written;
// the blog page shows an empty state until then.
export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date, e.g. "2027-01-15"
  tags: string[];
  href: string; // where the full post lives (e.g. a dev.to / Medium / Hashnode URL)
};

export const posts: Post[] = [];
