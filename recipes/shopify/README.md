# Shopify (product pages)

Adds two AI buttons to a product page, built from the product's title and description. A plain-text copy of the product is available at `?view=md`.

This recipe uses Liquid only. It's tested against the docs, not against a live store, so try it in a theme copy first.

## Steps

1. In the theme code editor, add `assets/ask-this-page.js` and paste the contents of `src/ask-this-page.js` from this repo.
2. Add `snippets/ask-this-page.liquid` from this folder.
3. In your product template or section (for example `sections/main-product.liquid`), put `{% render 'ask-this-page' %}` where you want the buttons, such as under the add-to-cart form.
4. Add `templates/product.md.liquid` from this folder. This is the markdown alternate template.
5. Open a product, then open the same URL with `?view=md` added.

## How the markdown part works, and where it stops

Shopify's docs say an alternate template is named `product.<suffix>.liquid` and is rendered with `?view=<suffix>`. So `product.md.liquid` answers to `/products/your-product?view=md`. `{% layout none %}` at the top of the file turns off the theme layout, so you get the template's output and no header or footer.

What I could not confirm:

- There's no `/products/your-product.md` path. A `.md` suffix isn't something a theme can define, so the twin lives at `?view=md`.
- I found nothing in Shopify's docs that lets a template set its own `Content-Type`. Assume the response goes out as `text/html`. Browsers will show the text, mostly on one line unless you keep the line breaks, and a "download" link will save a file with the wrong type. Name the file in the `download` attribute if you add one.
- The product description is stored as HTML. The template runs it through `strip_html`, which gives plain text, not markdown. Lists and headings lose their shape.
- Some themes and apps cache or rewrite `?view=` URLs. Check that `?view=md` returns your template.
- A `json` or `liquid` alternate template can also be assigned to a product in the admin. Don't assign this one to a product. It's meant to be reached with the `view` parameter.

If the HTML content type is a dealbreaker, the other route is an app proxy that serves real markdown. That's outside this kit.

## Prompts for a store

The snippet uses `summarize` and `apply`. "Apply it to me" asks the shopper questions about their use before it says anything, and that fits a product page well. Keep the description honest. The prompt can only be as accurate as the page it points to.

## Honest limits

- The summary is the first 220 characters of the description, stripped of HTML. If your descriptions open with a sales line, set a metafield for a summary and use that in the snippet instead.
- Variants, prices and stock aren't in the prompt on purpose. They change, and the AI would quote a stale number.
- Long titles plus a long summary can pass the [2,000-character URL limit](../../docs/gotchas.md). The link is dropped and a warning goes to the browser console.
