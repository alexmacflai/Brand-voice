import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { guidelineMarkdown } from '../../../lib/exports';

export const getStaticPaths = (async () =>
  (await getCollection('brands')).map((b) => ({ params: { slug: b.id }, props: { brand: b } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(guidelineMarkdown(props.brand.data, props.brand.body ?? ''), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
