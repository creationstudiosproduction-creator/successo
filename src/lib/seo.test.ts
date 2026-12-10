import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SITE_URL, abs, pageHead } from "./seo";

test("canonical URLs prioritize the public Successo domain", () => {
  assert.equal(SITE_URL, "https://successo.bio");
  assert.equal(abs("/contacto"), "https://successo.bio/contacto");
  assert.deepEqual(pageHead({ title: "Successo", description: "Bioinsumos", path: "/" }).links,
    [{ rel: "canonical", href: "https://successo.bio/" }]);
});

test("crawler sitemap directive uses the public Successo domain", () => {
  const robots = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");
  assert.equal(robots.split("\n").find((line) => line.startsWith("Sitemap:")),
    "Sitemap: https://successo.bio/sitemap.xml");
});