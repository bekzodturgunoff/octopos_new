/**
 * /llms.txt: a plain-text map of the site for AI assistants and AI search (llmstxt.org format).
 *
 * Built from the same data the pages use (English strings, FAQ, apps, guides, solutions), so it
 * never says something the site doesn't. English, because that is what most models read best;
 * every entry links the English page, and the site also exists in uz, ru, ko and tr.
 */
import type { APIRoute } from "astro";
import { apps } from "../data/apps";
import { faqs } from "../data/faqs";
import { GUIDES, guidePath } from "../data/guides";
import { SOLUTIONS, solContent, solPath } from "../data/solutions";
import { tr } from "../data/i18n";

const SITE = "https://octopos.uz";
const en = (key: string, fallback = ""): string => tr(key, "en") ?? fallback;
const url = (path: string): string => SITE + path;
/** One line: no line breaks or doubled spaces inside a list item. */
const line = (s: string): string => s.replace(/\s+/g, " ").trim();

export const GET: APIRoute = () => {
  const out: string[] = [];

  out.push("# Octopos", "");
  out.push(`> ${line(en("meta.home.desc"))}`, "");
  out.push(
    line(`Octopos is a point-of-sale and business system made in Uzbekistan. One account covers the cash
    register, kitchen display, QR menu at the table, online store, inventory, fiscal receipts and the
    owner's dashboard, and the apps keep working when the internet drops. The website is in Uzbek
    (default), English, Russian, Korean and Turkish.`),
    "",
  );

  out.push("## Apps", "");
  for (const a of apps) {
    const desc = line(en(`app.${a.slug}.desc`, a.desc));
    out.push(`- [${a.name}](${url(`/en/apps/${a.slug}/`)}): ${desc}${a.soon ? " (coming soon)" : ""}`);
  }
  out.push("");

  out.push("## Frequently asked questions", "");
  for (const f of faqs) {
    const q = en(f.q);
    const ans = en(f.a);
    if (q && ans) out.push(`- **${line(q)}** ${line(ans)}`);
  }
  out.push("");

  out.push("## Solutions by business type", "");
  for (const s of SOLUTIONS) {
    const c = solContent(s, "en");
    out.push(`- [${line(c.name || c.title)}](${url(solPath(s, "en"))}): ${line(c.desc)}`);
  }
  out.push("");

  out.push("## Guides", "");
  for (const g of GUIDES) {
    const c = g.content.en;
    if (c) out.push(`- [${line(c.title)}](${url(guidePath(g, "en"))}): ${line(c.desc)}`);
  }
  out.push("");

  out.push("## Key pages", "");
  out.push(`- [Pricing](${url("/en/pricing/")}): ${line(en("meta.pricing.desc"))}`);
  out.push(`- [FAQ](${url("/en/faq/")}): ${line(en("meta.faq.desc"))}`);
  out.push(`- [All apps](${url("/en/apps/")})`);
  out.push(`- [Home, Uzbek](${url("/")}) · [English](${url("/en/")}) · [Russian](${url("/ru/")}) · [Korean](${url("/ko/")}) · [Turkish](${url("/tr/")})`);
  out.push("");

  out.push("## Contact", "");
  out.push("- Email: support@octopos.uz");
  out.push("- Phone: +998 94 150 03 30, +998 50 188 66 69");
  out.push("");

  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
