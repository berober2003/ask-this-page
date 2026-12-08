# WordPress

Adds the two AI buttons above every single post, and a markdown copy at `?format=md`.

## Steps

1. Make the folder `wp-content/mu-plugins/ask-this-page/` and copy `src/ask-this-page.js` from this repo into it.
2. Copy `ask-this-page.php` from this folder to `wp-content/mu-plugins/ask-this-page.php`. Files in `mu-plugins/` load on their own, no activation.
3. Open any post. The buttons sit above the content.
4. Open `your-post-url/?format=md`. You should get plain text.

If you'd rather not use a must-use plugin, paste the PHP into your child theme's `functions.php` and change the `plugins_url()` call to `get_stylesheet_directory_uri()`.

## What it does

- The config comes from the post: title, excerpt (or the first 30 words), author name, permalink.
- The summary is the excerpt, so write a good one. It's the line the AI sees.
- The markdown endpoint returns 404 for drafts, private posts and password-protected posts.

## Style it

The buttons inherit your font and text color. To change the border, accent or size, set the custom properties on `.ask-this-page` in your theme CSS:

```css
.ask-this-page { --atp-line: #d9d3c7; --atp-accent: #b4531f; --atp-size: 12px; }
```

## Honest limits

- The markdown is a rough conversion. It strips tags and keeps paragraphs and heading text, and it drops the `#` marks, lists, links and images. If you want real markdown, put a converter library in the `template_redirect` function.
- Page builders and shortcodes. The export runs the normal content filter, so what a shortcode prints is what you get. Anything built in JavaScript won't be there.
- `?format=md` is a query string, not a `.md` path. Some caching plugins serve one cached copy for every query string. Exclude `format` from the cache, or check that `?format=md` returns text and not the page.
- Prefer `/my-post.md`? Add a rewrite rule with `add_rewrite_rule` and flush permalinks. It's more setup, and the query string does the same job.
- Excerpts that contain HTML or shortcodes are stripped to plain text before they go in the prompt. Keep them to a sentence or two, because a long excerpt pushes the links over the [2,000-character limit](../../docs/gotchas.md) and they get dropped.
