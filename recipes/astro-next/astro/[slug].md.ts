// src/pages/blog/[slug].md.ts  ->  /blog/my-post.md at build time
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const SITE = "https://example.com";

export async function getStaticPaths() {
  // Same rule as the page route: leave drafts out of production.
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.map((post) => ({ params: { slug: post.slug }, props: { post } }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: any };
  const d = post.data;
  const header =
    `# ${d.title}\n\n> ${d.description}\n\n` +
    `_${d.author ?? "Author"} · ${d.date.toISOString().slice(0, 10)} · ${SITE}/blog/${post.slug}/_\n\n---\n\n`;
  // post.body is the raw markdown with frontmatter already removed.
  return new Response(header + post.body + "\n", {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
