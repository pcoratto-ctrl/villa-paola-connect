import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderStaticPage, staticPaths } from "../lib/staticPublicDocument";

describe("English homepage SEO", () => {
  it("makes /en/ indexable without changing private page indexing", () => {
    const head = new DOMParser().parseFromString(renderStaticPage("/en/").head, "text/html");
    expect(head.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index,follow");
    expect(renderStaticPage("/admin").head).toContain('content="noindex,nofollow"');
  });

  it("uses exactly one self-canonical on /en/ and preserves the Italian canonical", () => {
    const head = new DOMParser().parseFromString(renderStaticPage("/en/").head, "text/html");
    expect(head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe("https://villapaolacaposuvero.it/en/");
    expect(renderStaticPage("/").head).toContain('rel="canonical" href="https://villapaolacaposuvero.it/"');
  });

  it("generates the English homepage in English and includes its public URL in the sitemap", () => {
    expect(renderStaticPage("/en/").lang).toBe("en");
    expect(renderStaticPage("/").lang).toBe("it");
    expect(staticPaths).toContain("/en/");
    expect(readFileSync("public/sitemap.xml", "utf8")).toContain("<loc>https://villapaolacaposuvero.it/en/</loc>");
  });
});