/*!
 * ask-this-page 0.1.0 (MIT, Copyright (c) 2026 Ben Roberts)
 * https://github.com/berober2003/ask-this-page
 *
 * Adds "Ask an AI" buttons to a page. Each prompt is a label plus one logo link per
 * destination (Claude, ChatGPT, Perplexity). The link opens the AI with a prompt that
 * already carries the page's title, a one-line summary and a markdown URL.
 *
 * One file, no dependencies, no build. Works as a plain <script> and as
 * <script type="module">. Both set window.AskThisPage.
 *
 * Destination logos: paths from @lobehub/icons-static-svg 1.107.0,
 * Copyright (c) 2023 LobeHub, MIT License
 * (https://github.com/lobehub/lobe-icons/blob/master/LICENSE). Full text in
 * THIRD-PARTY-NOTICES.md. Trademarks belong to Anthropic, OpenAI and Perplexity and are
 * used only to name the destination.
 */
(function (root) {
  "use strict";

  var MAX_URL = 2000;

  var DESTINATIONS = [
    { id: "claude", label: "Claude", base: "https://claude.ai/new?q=" },
    { id: "chatgpt", label: "ChatGPT", base: "https://chatgpt.com/?q=" },
    { id: "perplexity", label: "Perplexity", base: "https://www.perplexity.ai/search?q=" },
  ];

  var ICONS = {
    claude: "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z",
    chatgpt: "M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z",
    perplexity: "M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z",
  };

  // Built-in prompt types. The ask is appended to the context block.
  var TYPES = {
    summarize: {
      label: "Summarize it",
      ask:
        "Give me the gist in a few sentences, then ask me which part I want to dig into. If you can't open the link, work from the short version and tell me that's what you did.",
    },
    apply: {
      label: "Apply it to me",
      ask:
        "Apply this to me. Before you tell me anything, ask me 2 or 3 questions about my situation: my job, my team, the decision in front of me. Then tell me what I'd actually do with it this month, and what I can skip.",
    },
  };
  var DEFAULT_IDS = ["summarize", "apply"];

  // encodeURIComponent leaves ' alone, but browsers send it as %27 in a query string, so
  // the length we check is the length that goes out.
  function encodePrompt(text) {
    return encodeURIComponent(text).replace(/'/g, "%27");
  }

  function absolute(url) {
    if (!url) return "";
    try {
      return new URL(url, root.location ? root.location.href : undefined).href;
    } catch (e) {
      return String(url);
    }
  }

  function pageKey(config) {
    if (config.page) return config.page;
    try {
      return root.location.pathname;
    } catch (e) {
      return "";
    }
  }

  // The block that goes before every prompt. It lets the AI work when it can't fetch the page.
  function contextBlock(config) {
    var lines = [];
    var by = config.author ? " by " + config.author : "";
    lines.push('I\'m reading "' + config.title + '"' + by + ".");
    if (config.summary) lines.push("The short version: " + String(config.summary).trim());
    var md = absolute(config.markdownUrl);
    if (md) lines.push("Full text (markdown): " + md);
    else if (config.pageUrl) lines.push("Page: " + absolute(config.pageUrl));
    return lines.join("\n") + "\n\n";
  }

  function resolvePrompts(config) {
    var entries = config.prompts && config.prompts.length
      ? config.prompts
      : DEFAULT_IDS.map(function (id) { return { id: id }; });
    var context = contextBlock(config);
    var out = [];
    entries.forEach(function (e) {
      var builtin = Object.prototype.hasOwnProperty.call(TYPES, e.id) ? TYPES[e.id] : null;
      // A built-in id always uses its own copy. label and prompt only count on a custom id.
      var label = builtin ? builtin.label : e.label && String(e.label).trim();
      var ask = builtin ? builtin.ask : e.prompt && String(e.prompt).trim();
      if (!label || !ask) {
        console.warn('ask-this-page: prompt "' + e.id + '" needs a label and a prompt, skipped.');
        return;
      }
      out.push({ id: e.id, label: label, text: context + ask });
    });
    return out;
  }

  function resolveDestinations(config) {
    if (!config.destinations || !config.destinations.length) return DESTINATIONS;
    return DESTINATIONS.filter(function (d) { return config.destinations.indexOf(d.id) !== -1; });
  }

  // Pure: config in, [{id, label, links:[{dest,label,href}]}] out. Over-long links are
  // dropped with a console warning that names the page, the prompt and the destination.
  function build(config) {
    if (!config || !config.title) throw new Error("ask-this-page: config.title is required");
    var page = pageKey(config);
    var dests = resolveDestinations(config);
    return resolvePrompts(config).map(function (p) {
      var links = [];
      dests.forEach(function (d) {
        var href = d.base + encodePrompt(p.text);
        if (href.length > MAX_URL) {
          console.warn(
            "ask-this-page: " + page + ' prompt "' + p.id + '" ' + d.id + " URL is " + href.length +
              " chars (max " + MAX_URL + "). Link dropped. Shorten the summary or the prompt."
          );
          return;
        }
        links.push({ dest: d.id, label: d.label, href: href });
      });
      return { id: p.id, label: p.label, text: p.text, links: links };
    });
  }

  var CSS =
    ".atp-root{display:inline-flex;flex-wrap:wrap;gap:var(--atp-gap,8px);font-family:var(--atp-font,inherit)}" +
    ".atp-root.atp-contents{display:contents}" +
    ".atp-group{display:inline-flex;align-items:stretch;overflow:hidden;border:1px solid var(--atp-line,color-mix(in srgb,currentColor 25%,transparent));border-radius:var(--atp-radius,6px);color:var(--atp-ink,inherit);background:var(--atp-bg,transparent)}" +
    ".atp-label{display:flex;align-items:center;min-width:0;padding:8px 11px;font-size:var(--atp-size,11px);line-height:1.2;letter-spacing:.04em;text-transform:var(--atp-transform,uppercase)}" +
    ".atp-link{display:flex;align-items:center;padding:0 9px;border-left:1px solid var(--atp-line,color-mix(in srgb,currentColor 25%,transparent));color:inherit;text-decoration:none;transition:background-color .15s,color .15s}" +
    ".atp-link:hover{color:var(--atp-accent,inherit);background:var(--atp-hover,color-mix(in srgb,currentColor 8%,transparent))}" +
    ".atp-link:focus-visible{outline:2px solid var(--atp-accent,currentColor);outline-offset:-2px}" +
    ".atp-link svg{display:block;width:15px;height:15px}";

  function injectCss(doc) {
    if (doc.getElementById("atp-style")) return;
    var s = doc.createElement("style");
    s.id = "atp-style";
    s.textContent = CSS;
    (doc.head || doc.documentElement).appendChild(s);
  }

  // One ask_ai_click per left or middle click, sent to whatever analytics exists, plus a
  // DOM event so any other tool can listen.
  function track(props, href) {
    var w = root;
    try {
      if (typeof w.gtag === "function") {
        w.gtag("event", "ask_ai_click", Object.assign({}, props, { link_url: href.split("?")[0], outbound: true }));
      }
    } catch (e) {}
    try {
      if (typeof w.va === "function") w.va("event", { name: "ask_ai_click", data: props });
    } catch (e) {}
    try {
      if (typeof w.plausible === "function") w.plausible("ask_ai_click", { props: props });
    } catch (e) {}
    try {
      w.document.dispatchEvent(new w.CustomEvent("ask-this-page:click", { detail: props }));
    } catch (e) {}
  }

  function mount(el, config) {
    var doc = el.ownerDocument;
    injectCss(doc);
    var page = pageKey(config);
    var rows = build(config);
    var wrap = doc.createElement("span");
    wrap.className = "atp-root" + (config.display === "contents" ? " atp-contents" : "");
    wrap.setAttribute("data-ask-this-page-root", "");

    rows.forEach(function (r) {
      if (!r.links.length) return;
      var group = doc.createElement("span");
      group.className = "atp-group";
      var label = doc.createElement("span");
      label.className = "atp-label";
      label.textContent = r.label;
      group.appendChild(label);
      r.links.forEach(function (l) {
        var a = doc.createElement("a");
        a.className = "atp-link";
        a.href = l.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.title = "Ask " + l.label;
        a.setAttribute("aria-label", r.label + ": open " + l.label + " with this prompt");
        a.setAttribute("data-prompt", r.id);
        a.setAttribute("data-dest", l.dest);
        a.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true" fill-rule="evenodd"><path fill="currentColor" d="' +
          ICONS[l.dest] + '"/></svg>';
        group.appendChild(a);
      });
      wrap.appendChild(group);
    });

    function onOpen(e) {
      if (e.type === "auxclick" && e.button !== 1) return;
      var a = e.target && e.target.closest ? e.target.closest("a[data-dest]") : null;
      if (!a || !wrap.contains(a)) return;
      track({ page: page, prompt: a.getAttribute("data-prompt"), destination: a.getAttribute("data-dest") }, a.href);
    }
    wrap.addEventListener("click", onOpen);
    wrap.addEventListener("auxclick", onOpen);

    el.appendChild(wrap);
    return { el: wrap, rows: rows };
  }

  // <script type="application/json" data-ask-this-page [data-target="#selector"]>
  // Renders into the target, or right after the script tag when there is no target.
  function auto(doc) {
    var tags = doc.querySelectorAll('script[type="application/json"][data-ask-this-page]');
    Array.prototype.forEach.call(tags, function (tag) {
      if (tag.getAttribute("data-atp-done")) return;
      var config;
      try {
        config = JSON.parse(tag.textContent);
      } catch (e) {
        console.warn("ask-this-page: the JSON block is not valid JSON.", e);
        return;
      }
      var sel = tag.getAttribute("data-target");
      var host = sel ? doc.querySelector(sel) : null;
      tag.setAttribute("data-atp-done", "1");
      try {
        if (host) mount(host, config);
        else {
          var holder = doc.createElement("div");
          tag.parentNode.insertBefore(holder, tag.nextSibling);
          mount(holder, config);
        }
      } catch (e) {
        console.warn(e.message || e);
      }
    });
  }

  var api = { mount: mount, build: build, encodePrompt: encodePrompt, MAX_URL: MAX_URL, version: "0.1.0" };
  root.AskThisPage = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  if (root.document) {
    if (root.document.readyState === "loading") {
      root.document.addEventListener("DOMContentLoaded", function () { auto(root.document); });
    } else {
      auto(root.document);
    }
  }
})(typeof window !== "undefined" ? window : this);
