# Astro and Next.js

A small component that renders the buttons, plus a route that serves each page as markdown.

## Astro

1. Copy `src/ask-this-page.js` from the kit to `public/ask-this-page.js`.
2. Copy `astro/AskThisPage.astro` to `src/components/`.
3. Copy `astro/[slug].md.ts` to `src/pages/blog/[slug].md.ts` and change the collection name and `SITE`.
4. Use the component in your post layout. `astro/usage.astro` shows the props.
5. Run `astro build`. You get `/blog/my-post/` and `/blog/my-post.md`.

Astro writes a static file for each path, so the `.md` URL works exactly as a file would. If you add a "Download .md" link, give it the `download` attribute so the browser saves it.

## Next.js (App Router)

1. Copy `src/ask-this-page.js` to `public/ask-this-page.js`.
2. Copy `next/AskThisPage.tsx` to `components/`.
3. Render it from your post page with `title`, `summary`, `markdownUrl` and `pageUrl`.
4. Copy `next/app/md/[slug]/route.ts` to `app/md/[slug]/route.ts`, change `SITE`, and point `getPost` at your content loader.

## Honest limits

- I didn't find a supported way to give an App Router dynamic segment a `.md` suffix, so the twin lives at `/md/my-post`, not `/blog/my-post.md`. If you want the suffix, add a rewrite in `next.config.js` from `/blog/:slug.md` to `/md/:slug`. I haven't tested that rewrite here, so check it on a preview deploy.
- The `.md` route returns whatever your loader gives it. If your posts are MDX, the body has JSX in it. Strip or convert it before you serve it.
- Draft handling is yours. Both examples skip drafts. Check that your preview builds follow the same rule as the page.
- The `Content-Type` is `text/markdown`. Browsers will usually offer to download it instead of showing it. That's fine for a download button and a surprise for someone who pastes the link into a tab.
- Both components set `display: contents` so the groups join whatever button row you put them in.
