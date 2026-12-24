import assert from "node:assert/strict";
import research from "../src/data/research.json" with { type: "json" };

// Use a local production build by default. Metadata always points to the public site.
const site = "https://www.koushatalebian.com";
const target = new URL(process.argv[2] ?? "http://127.0.0.1:4042").origin;
const titles = new Map();
const descriptions = new Map();
const links = new Map();

async function request(path) {
  const response = await fetch(target + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(30_000),
  });
  assert.equal(response.status, 200, `${path} returned ${response.status}`);
  return response;
}

// React escapes both text and attribute values, including apostrophes in descriptions.
function decode(value) {
  const named = { amp: "&", apos: "'", quot: '"', lt: "<", gt: ">", nbsp: " " };
  return value.replace(
    /&(amp|apos|quot|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi,
    (_, key) =>
      named[key] ??
      String.fromCodePoint(Number(key.slice(1).replace(/^x/i, "0x"))),
  );
}

function attributes(tag) {
  return Object.fromEntries(
    Array.from(tag.matchAll(/([\w:-]+)="([^"]*)"/g), ([, key, value]) => [
      key,
      decode(value),
    ]),
  );
}

function tags(html, name) {
  const matches = html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"));
  return Array.from(matches, ([tag]) => attributes(tag));
}

function single(values, label) {
  assert.equal(
    values.length,
    1,
    `${label} expected once, found ${values.length}`,
  );
  assert(values[0]?.trim(), `${label} is empty`);
  return values[0].trim();
}

function checkText(path, key, value, min, max, seen) {
  const length = [...value].length;
  assert(
    length >= min && length <= max,
    `${path} ${key} has ${length} characters`,
  );
  assert(!seen.has(value), `${path} duplicates ${key} from ${seen.get(value)}`);
  seen.set(value, path);
}

function checkPage(html, path) {
  // Exclude Next's serialized page payload so escaped markup cannot pass a check.
  const schemas = [];
  html = html.replace(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
    (_, attrs, body) => {
      if (attributes(attrs).type === "application/ld+json") {
        schemas.push(...[JSON.parse(body)].flat());
      }
      return "";
    },
  );
  assert(schemas.length, path + " has no JSON-LD");
  for (const schema of schemas) {
    assert(schema?.["@context"], path + " missing JSON-LD context");
    const nodes = schema["@graph"] ?? [schema];
    assert(
      nodes.length && nodes.every((n) => n["@type"]),
      path + " missing JSON-LD type",
    );
  }

  const content = (pattern) =>
    Array.from(html.matchAll(pattern), ([, text]) =>
      decode(text.replace(/<[^>]*>/g, "")),
    );
  single(content(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi), path + " H1");
  const title = single(
    content(/<title\b[^>]*>([\s\S]*?)<\/title>/gi),
    path + " title",
  );
  const meta = tags(html, "meta");
  function field(key) {
    const matches = meta.filter((m) => (m.name ?? m.property) === key);
    return single(
      matches.map((m) => m.content),
      `${path} ${key}`,
    );
  }
  checkText(path, "title", title, 30, 60, titles);
  checkText(path, "description", field("description"), 120, 160, descriptions);
  const entry = research.find((item) => path === `/research/${item.id}`);
  const oeis = entry?.type.match(/^OEIS A\d+/)?.[0];
  if (oeis) {
    assert(title.includes(oeis) && field("description").includes(oeis), path + " missing OEIS ID");
  }
  if (entry?.citation) {
    assert.equal(field("citation_title"), entry.title);
    assert.equal(field("citation_publication_date"), entry.date);
    assert.deepEqual(meta.filter((m) => m.name === "citation_author").map((m) => m.content), entry.authors);
    for (const [key, value] of Object.entries(entry.citation)) {
      assert.equal(field(`citation_${key}`), value);
    }
    const type = entry.citation.dissertation_institution ? "Thesis" : "ScholarlyArticle";
    assert(schemas.some((s) => s["@type"] === type && s.name === entry.title), path + " missing " + type);
  }
  for (const tag of meta.filter((m) => /^(robots|googlebot)$/i.test(m.name))) {
    assert.doesNotMatch(tag.content, /\b(noindex|none)\b/i, path);
  }

  const page = site + path;
  const canonical = tags(html, "link")
    .filter((l) => l.rel === "canonical")
    .map((l) => l.href);
  assert.equal(new URL(single(canonical, path + " canonical")).href, page);
  assert.equal(new URL(field("og:url")).href, page);
  function track(href) {
    const url = new URL(href, page);
    if ([site, target].includes(url.origin))
      links.set(url.pathname + url.search, path);
    else
      assert(
        !/^(www\.)?koushatalebian\.com$/.test(url.hostname),
        `${path} links to ${href}`,
      );
  }
  for (const prefix of ["og:", "twitter:"]) {
    field(prefix + "title");
    field(prefix + "description");
    const image = new URL(field(prefix + "image"));
    assert.equal(image.protocol, "https:", path + " social image");
    track(image.href);
  }
  for (const img of tags(html, "img")) {
    assert(img.alt?.trim() && img.src, path + " missing image alt or src");
    track(img.src);
  }
  for (const link of tags(html, "a")) if (link.href) track(link.href);
}

const [robots, sitemap] = await Promise.all(
  ["/robots.txt", "/sitemap.xml"].map(async (path) =>
    (await request(path)).text(),
  ),
);
assert.match(robots, /^User-agent:\s*\*\s*$/im);
assert.doesNotMatch(robots, /^Disallow:[ \t]*\//im);
assert.deepEqual(
  Array.from(robots.matchAll(/^Sitemap:[ \t]*(\S+)/gim), ([, url]) => url),
  [site + "/sitemap.xml"],
);
const paths = new Set();
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(decode(loc.trim()));
  assert.equal(url.href, site + url.pathname);
  assert(!paths.has(url.pathname), "Duplicate sitemap path " + url.pathname);
  paths.add(url.pathname);
}
for (const path of ["/", "/about", "/contacts", "/projects", "/experiences", "/research"]) {
  assert(paths.has(path), "Missing sitemap path " + path);
}
await Promise.all(
  [...paths].map(async (path) => {
    const response = await request(path);
    assert.match(
      response.headers.get("content-type") ?? "",
      /^text\/html\b/i,
      path,
    );
    assert.doesNotMatch(
      response.headers.get("x-robots-tag") ?? "",
      /\b(noindex|none)\b/i,
      path,
    );
    checkPage(await response.text(), path);
  }),
);
await Promise.all(
  [...links].map(async ([path, source]) => {
    if (paths.has(path)) return;
    const response = await request(path);
    await response.body?.cancel();
    if (response.headers.get("content-type")?.includes("text/html")) {
      assert(
        paths.has(path.split("?")[0]),
        `${source} links to ${path}, missing from sitemap`,
      );
    }
  }),
);
console.log(
  `SEO passed for ${paths.size} pages and ${links.size} internal URLs on ${target}`,
);
