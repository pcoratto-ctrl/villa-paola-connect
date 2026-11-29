import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderStaticPage, staticPaths } from "../lib/staticPublicDocument";

const target = "https://villapaolacaposuvero.it/";
const refresh = (path: string) => {
  const document = new DOMParser().parseFromString(renderStaticPage(path).head, "text/html");
  return document.querySelector('meta[http-equiv="refresh"]')?.getAttribute("content");
};

describe("Exact Italian homepage meta refresh", () => {
  it.each(["/it", "/it/"])("redirects %s immediately to the absolute homepage", (path) => {
    expect(staticPaths).toContain(path);
    expect(refresh(path)).toBe(`0; url=${target}`);
    const document = new DOMParser().parseFromString(renderStaticPage(path).head, "text/html");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(target);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("index,follow");
  });

  it("does not add redirects to any other generated path or Italian prefix sibling", () => {
    const unchanged = staticPaths.filter(path => !["/it", "/it/", "/it/home"].includes(path));
    for (const path of [...unchanged, "/it/altro", "/italia", "/itinerary"]) {
      expect(refresh(path), path).toBeUndefined();
    }
    expect(refresh("/it/home")).toBe(`0; url=${target}`);
  });

  it("keeps both addresses crawlable in robots.txt", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    const disallowed = [...robots.matchAll(/^Disallow:\s*(\S+)/gm)].map(match => match[1]);
    for (const path of ["/it", "/it/"]) {
      expect(disallowed.some(prefix => path.startsWith(prefix))).toBe(false);
    }
  });
});