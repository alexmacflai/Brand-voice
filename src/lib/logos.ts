import * as icons from 'simple-icons';

type SimpleIcon = { slug: string; path: string; title: string };
const bySlug = new Map<string, SimpleIcon>(
  Object.values(icons as Record<string, SimpleIcon>)
    .filter((i) => i && typeof i === 'object' && 'slug' in i)
    .map((i) => [i.slug, i]),
);

/** The SVG path for a brand's mark from Simple Icons, or undefined to fall back to a typographic tile. */
export const logoPath = (slug?: string) => (slug ? bySlug.get(slug)?.path : undefined);
