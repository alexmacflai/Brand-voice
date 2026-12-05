import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { skillMarkdown } from '../../../lib/exports';

export const getStaticPaths = (async () =>
  (await getCollection('brands')).map((b) => ({ params: { slug: b.id }, props: { brand: b } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(skillMarkdown(props.brand.data), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
