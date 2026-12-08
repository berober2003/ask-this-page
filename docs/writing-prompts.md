# Writing the prompts

The script builds each link from three parts: a context block, then the ask. You control all of it.

## The context block

Every prompt starts with the same few lines:

```
I'm reading "Page title" by Author.
The short version: one sentence about what the page says.
Full text (markdown): https://example.com/page.md

<the ask>
```

The block exists because the AI often can't open the page. Some assistants have no browsing, some are blocked by your robots rules, some just fail. With the block, the assistant can still do something useful from the title and the summary, and the ask tells it to say so when that's what it did.

Keep the summary to one or two sentences. Every character counts toward a [2,000-character URL limit](gotchas.md), and the script drops any link that goes over.

`author` is optional. Leave it out and the line reads `I'm reading "Page title".`

## The built-in prompt types

Two come with the script.

`summarize` ("Summarize it") asks for the gist in a few sentences, then asks which part you want to dig into. It also says what to do when the link doesn't open.

`apply` ("Apply it to me") asks 2 or 3 questions about the reader's situation first, then says what they'd do with the page this month and what they can skip. The questions come before any advice. That's the whole trick.

If you pass no `prompts`, you get both. A built-in id always uses its own wording. A label or prompt you set on `summarize` or `apply` is ignored.

## Writing your own

Add an entry with a new id, a label and a prompt:

```json
{ "id": "my-site", "label": "Put this on my site", "prompt": "Ask me what platform my site runs on, then walk me through adding this idea to it, one step at a time." }
```

The prompt gets the context block put in front of it. Don't repeat the title or the link inside your own text.

Some patterns that hold up:

- Ask first. "Ask me two questions, then answer" beats a straight answer, because the reader's situation is the part the AI doesn't have.
- Say what you want back. "What I'd do this month" is better than "thoughts?"
- Keep the label short. Two or three words. It's a button.

## Keep the claims honest

The prompt speaks for your page, so it shouldn't promise anything the page doesn't say.

1. Don't tell the AI the page proves something it only argues. If the page is your opinion, the prompt should let the AI call it an opinion.
2. Tell the AI which parts are its own. A line like "tell me which parts come from the page and which are your own opinion" keeps the reader from mistaking the assistant's guess for your position.
3. Don't invent a number, a source or a verdict in the prompt. If the AI can't get a fact, you want it to say so, and the built-in summarize prompt does exactly that for the link.
4. For a product page, ask for a fit check, not a recommendation to buy. The page can describe the product. It shouldn't talk the AI into a verdict.

Read your own prompt back as the reader. If it would embarrass you in a screenshot, rewrite it.
