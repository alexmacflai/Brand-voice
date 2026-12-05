import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { dimensions, traits } from './lib/taxonomy';

const position = z.number().int().min(1).max(5);
const traitIds = traits.map((t) => t.id) as [string, ...string[]];

const brands = defineCollection({
  loader: glob({ pattern: '*.md', base: './brands' }),
  schema: z.object({
    name: z.string(),
    domain: z.string(),
    industry: z.string(),
    /** One sentence: the voice in a nutshell. */
    summary: z.string(),
    basis: z.enum(['published', 'analysis']),
    /** Simple Icons slug for the logo, or omit for a typographic tile. */
    logo: z.string().optional(),
    /** Brand accent, used only on hover and on the brand page. */
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    dimensions: z.object(
      Object.fromEntries(dimensions.map((d) => [d.id, position])) as Record<
        (typeof dimensions)[number]['id'],
        typeof position
      >,
    ),
    traits: z.array(z.enum(traitIds)).min(2).max(4),
    /** Short rules a writer can follow. */
    do: z.array(z.string()).min(3),
    dont: z.array(z.string()).min(3),
    /** How the voice shifts by situation. */
    tone: z.array(z.object({ situation: z.string(), shift: z.string() })).min(2),
    /** Real lines from the brand (with source) or lines we wrote in its style (illustrative). */
    examples: z
      .array(
        z.object({
          text: z.string(),
          kind: z.enum(['quoted', 'illustrative']),
          source: z.url().optional(),
        }),
      )
      .min(2),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
    reviewed: z.coerce.date(),
  }),
});

export const collections = { brands };
