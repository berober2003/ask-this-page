# Ask This Page

Add "Summarize it" and "Apply it to me" buttons to any page. Each one opens Claude, ChatGPT or Perplexity with a prompt already typed: your page title, a one-line summary and a link to a markdown copy of the page.

It's one JavaScript file with no dependencies and no build step.

![The button row on the demo page](docs/img/demo.png)

## Quick start

1. Copy `src/ask-this-page.js` to your site.
2. Add `<span id="ask"></span>` where you want the buttons.
3. Add a config block anywhere on the page:
   ```html
   <script type="application/json" data-ask-this-page data-target="#ask">
   { "title": "My page", "summary": "One sentence on what it says.", "markdownUrl": "/my-page.md" }
   </script>
   ```
4. Load the script with `<script src="/ask-this-page.js"></script>`. A `<script type="module">` works too.
5. Open the page. You get two button groups with three logos each.

To mount it from your own code, call `AskThisPage.mount(element, config)`. Open `demo/index.html` for a working page (serve the repo root with any static server, since the demo loads `../src/ask-this-page.js`).

## Config

| Key | What it does |
|---|---|
| `title` | Required. Goes in the first line of every prompt. |
| `summary` | One or two sentences. This is what the AI sees if it can't open your page. |
| `markdownUrl` | Link to a markdown copy. Relative paths are made absolute. |
| `pageUrl` | Used when there's no `markdownUrl`. |
| `author` | Adds "by Name" to the first line. |
| `prompts` | `[{ "id": "summarize" }, { "id": "apply" }]` by default. Add your own with `{ "id", "label", "prompt" }`. |
| `destinations` | `["claude", "chatgpt", "perplexity"]` by default. |
| `display` | `"contents"` drops the wrapper so the groups join your own button row. |
| `page` | The page name sent with the click event. Defaults to the URL path. |

Style it with custom properties: `--atp-ink`, `--atp-line`, `--atp-accent`, `--atp-font`, `--atp-radius`, `--atp-size`, `--atp-gap`. The rest is inherited from your site.

## Clicks

Every left or middle click sends one `ask_ai_click` event with `page`, `prompt` and `destination`. It goes to `gtag`, Vercel's `va` and `plausible` when they exist, and always fires an `ask-this-page:click` event on `document`.

## Recipes

- [WordPress](recipes/wordpress/README.md): a must-use plugin and a `?format=md` endpoint.
- [Shopify](recipes/shopify/README.md): a product-page snippet and a `?view=md` template, with the limits spelled out.
- [Astro and Next.js](recipes/astro-next/README.md): a component and a markdown route for each.

## Docs

- [Why a page needs more than a reading mode](docs/why.md)
- [Serve a markdown copy of every page](docs/markdown-export.md)
- [Writing the prompts](docs/writing-prompts.md)
- [Gotchas](docs/gotchas.md): the 2,000-character URL limit, Perplexity, the Claude caution banner.

## Built while adding this to benroberts.ai

I built this for my own articles first, then pulled the part that isn't specific to my site into a kit. You can see it running at [benroberts.ai](https://www.benroberts.ai/).

## License

MIT. The logos come from lobe-icons, also MIT. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
