# Serve a markdown copy of every page

A markdown twin is the same content at a second URL, ending in `.md`. `/blog/my-post/` gets `/blog/my-post.md`.

## Why bother

Three reasons, in order of how often they come up.

1. Readers download it. The button says "Download .md" and the file lands in their notes.
2. AI tools read it cleanly. A rendered page is navigation, cookie banners, related-post cards and a footer. The markdown file is the content. When the AI can open the link, you get better answers. When it can't, the prompt still carries the title and the summary.
3. You get a stable address for the "full text" line in the prompt.

## What to put in the file

Keep it small and boring:

```
# Title

> One-line summary

_Author · 2026-12-08 · https://example.com/blog/my-post/_

---

The body, as markdown.
```

The title and summary at the top mean a reader who opens the file cold knows what it is. The canonical URL at the bottom of the header points back to the real page.

## How to serve it

Send `Content-Type: text/markdown; charset=utf-8`. Some hosts send `text/plain` for unknown extensions, and that's fine too. Browsers will show it as text or offer to save it. To force a save, link to it with the `download` attribute.

- Static site generators: write one extra file per page at build time. See [recipes/astro-next](../recipes/astro-next/README.md).
- WordPress: a rewrite rule or a `?format=md` query. See [recipes/wordpress](../recipes/wordpress/README.md).
- Shopify: an alternate template. It comes with limits, covered in [recipes/shopify](../recipes/shopify/README.md).

## Things to watch

- Draft pages. If drafts render on preview builds, the export should follow the same rule. Don't publish a markdown file for something the page itself hides.
- Gated content. If part of the page is behind a login or a paywall, the markdown file must not carry it. The twin is public the moment you serve it.
- Page builders. If your content is shortcodes or blocks, the export has to convert it. Strip the markup you can't convert. A half-converted file reads worse than a short one.
- Relative links. Rewrite them to absolute URLs, since the file will be read away from your site.
