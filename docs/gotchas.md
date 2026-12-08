# Gotchas

All of these came up while building the buttons. None are bugs in the script. They're how the destinations behave.

## The 2,000-character URL limit

The prompt rides in the URL, so a long summary breaks the link. The script encodes with `encodeURIComponent` and then turns `'` into `%27`, because browsers send an apostrophe that way and the length that counts is the length that goes out. Over 2,000 characters it logs a warning that names the page, the prompt and the destination, and drops that link. If all three destinations drop, the whole group disappears.

Fix it by shortening the summary. Roughly: the context block plus the built-in ask runs about 650 to 730 characters once encoded, with a one-sentence summary, so you have roughly 1,200 left. Every space becomes `%20` and most punctuation costs three characters, so the encoded length runs well past what you typed.

## Perplexity submits right away

Claude and ChatGPT put the prompt in the box and wait. Perplexity runs the search as soon as the page loads. A reader who clicks the Perplexity logo has asked the question, whether they meant to or not. Signed-out users often hit a sign-in wall before they see an answer. If that matters to you, pass `"destinations": ["claude", "chatgpt"]`.

## Claude shows a caution banner

When Claude opens from a link, it shows a banner saying to use caution before running the prompt, and it does not send anything. The reader presses enter. That's Claude protecting its users from links they didn't write, and it will apply to your links too. Don't try to work around it.

## ChatGPT prefills and waits

ChatGPT fills the box and stops. Same as Claude minus the banner. The reader sends.

## Destinations change

These URL formats (`claude.ai/new?q=`, `chatgpt.com/?q=`, `perplexity.ai/search?q=`) aren't a published API. They've worked for a while and they can change. If a destination stops prefilling, edit the `DESTINATIONS` list at the top of `src/ask-this-page.js`.

## Analytics on localhost and previews

The click event goes to whatever is on the page (`gtag`, Vercel's `va`, `plausible`) and always fires `ask-this-page:click` on the document. On localhost and preview deploys those tools usually don't load, so you'll see nothing in your dashboard. That's normal. Listen for the DOM event to check that it fires:

```js
document.addEventListener("ask-this-page:click", (e) => console.log(e.detail));
```

Vercel's analytics script and most ad blockers also drop events from readers who block trackers. Treat the counts as a floor.

## Two clicks, one event

The script counts left clicks and middle clicks, since both open a destination. A right click doesn't count.
