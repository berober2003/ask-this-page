// components/AskThisPage.tsx  (App Router, works as a server component)
import Script from "next/script";

type Props = { title: string; summary: string; markdownUrl: string; pageUrl: string; author?: string };

export default function AskThisPage(props: Props) {
  const config = { ...props, prompts: [{ id: "summarize" }, { id: "apply" }], display: "contents" };
  // Escape "<" so a title containing "</script>" can't close the tag.
  const json = JSON.stringify(config).replace(/</g, "\\u003c");
  return (
    <>
      <span className="ask-this-page" style={{ display: "contents" }} />
      <script
        type="application/json"
        data-ask-this-page=""
        data-target=".ask-this-page"
        dangerouslySetInnerHTML={{ __html: json }}
      />
      {/* public/ask-this-page.js is the kit's src/ask-this-page.js */}
      <Script src="/ask-this-page.js" strategy="afterInteractive" />
    </>
  );
}
