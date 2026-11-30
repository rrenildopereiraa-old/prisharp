import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { offered } from "../../src/engine/offers.js";

const url = "https://example.com/";
const link = (rel, href, type = "") => ({
	rel: rel.split(" "),
	type,
	href,
	tag: `<link rel="${rel}" href="${href}">`,
});
const meta = (key, content) => ({
	key,
	content,
	tag: `<meta property="${key}" content="${content}">`,
});
const by = (items) => Object.fromEntries(items.map((item) => [item.id, item]));

test("a bare page offers nothing, and every item says so", () => {
	const items = offered({ url });
	assert.equal(items.length, 10);
	for (const item of items) {
		assert.equal(item.found, false, item.id);
		assert.equal(item.summary, "", item.id);
		assert.deepEqual(item.evidence, [], item.id);
		assert.match(item.website, /^https:\/\//);
	}
});

test("each item shows the tag, link or line it was found from", () => {
	const items = by(
		offered(
			{
				url,
				meta: [
					meta("og:title", "Example"),
					meta("og:image", "https://example.com/card.png"),
					meta("twitter:card", "summary_large_image"),
				],
				links: [
					link(
						"alternate",
						"https://example.com/feed.xml",
						"application/rss+xml",
					),
					link("alternate", "https://example.com/fr/", ""),
					link("manifest", "https://example.com/site.webmanifest"),
					link("icon", "https://example.com/icon.svg"),
					link("apple-touch-icon", "https://example.com/apple.png"),
				],
				data: [{ types: ["Organization", "WebSite"], text: '{"@type":"…"}' }],
				worker: "https://example.com/sw.js",
				robots: {
					from: "https://example.com/robots.txt",
					text: "# hi\nUser-agent: *\nDisallow: /admin\n\nSitemap: https://example.com/sitemap.xml\n",
				},
				sitemap: null,
			},
			undefined,
		),
	);

	assert.equal(items["open-graph"].summary, "2 tags");
	assert.equal(items["open-graph"].evidence[0].where.from, url);
	assert.match(items["open-graph"].evidence[1].text, /og:image/);
	assert.equal(items["x-card"].summary, "summary_large_image");
	assert.equal(items.feed.summary, "RSS");
	assert.equal(
		items.feed.evidence.length,
		1,
		"an alternate language is no feed",
	);
	assert.equal(items.manifest.summary, "Installable");
	assert.equal(
		items["service-worker"].evidence[0].text,
		"https://example.com/sw.js",
	);
	assert.equal(items.robots.summary, "3 rules");
	assert.equal(
		items.robots.evidence[0].where.from,
		"https://example.com/robots.txt",
	);
	assert.equal(items.sitemap.summary, "In robots.txt");
	assert.equal(
		items.sitemap.evidence[0].text,
		"Sitemap: https://example.com/sitemap.xml",
	);
	assert.equal(items["structured-data"].summary, "Organization, WebSite");
	assert.equal(items.favicon.summary, "1 icon");
	assert.equal(items["apple-touch-icon"].found, true);
});

test("Open Graph needs og:title or og:image, not any og: tag", () => {
	const items = by(offered({ url, meta: [meta("og:locale", "en_US")] }));
	assert.equal(items["open-graph"].found, false);
});

test("a sitemap is found at /sitemap.xml only when it is one", () => {
	const sitemap = (text) =>
		by(
			offered({
				url,
				sitemap: { from: "https://example.com/sitemap.xml", text },
			}),
		).sitemap;
	assert.equal(
		sitemap('<?xml?><urlset xmlns="x"><url/></urlset>').summary,
		"sitemap.xml",
	);
	assert.equal(sitemap("<sitemapindex>").found, true);
	assert.equal(sitemap("Not found").found, false);
});

test("a robots.txt with no rules, such as a catch-all page, is no robots.txt", () => {
	const items = by(
		offered({
			url,
			robots: { from: "https://example.com/robots.txt", text: "hello" },
		}),
	);
	assert.equal(items.robots.found, false);
});

test("the tab's own icon counts as a favicon when the page names none", () => {
	const items = by(offered({ url }, "https://example.com/favicon.ico"));
	assert.equal(items.favicon.found, true);
	assert.equal(items.favicon.summary, "The tab's icon");
	assert.equal(
		items.favicon.evidence[0].text,
		"https://example.com/favicon.ico",
	);
});
