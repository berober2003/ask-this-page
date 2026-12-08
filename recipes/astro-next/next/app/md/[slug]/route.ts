// app/md/[slug]/route.ts  ->  /md/my-post
// No supported ".md" suffix on a dynamic segment that I found, so the twin gets its own prefix. See the README.
import { getPost } from "@/lib/posts"; // your own loader: { title, description, author, date, body }

const SITE = "https://example.com";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || post.draft) return new Response("Not found", { status: 404 });
  const text =
    `# ${post.title}\n\n> ${post.description}\n\n` +
    `_${post.author} · ${post.date} · ${SITE}/blog/${slug}/_\n\n---\n\n${post.body}\n`;
  return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
