// What a site offers beside its technologies: link previews, a feed, an
// installable app, and the files search engines read. They are not
// technologies, so they get a section of their own under the list, each with
// a tick or a cross and, when found, what gave it away. `offers` in
// collect.js reads the page; this works out what it means.

const FEEDS = {
	"application/rss+xml": "RSS",
	"application/atom+xml": "Atom",
	"application/feed+json": "JSON Feed",
	"application/json+feed": "JSON Feed",
};

// A line in robots.txt that is a rule, not a comment or a blank.
const RULE = /^\s*(user-agent|disallow|allow|sitemap|crawl-delay|host)\s*:/i;
const SITEMAP_LINE = /^\s*sitemap\s*:\s*(\S+)/i;

const plural = (count, one, many = `${one}s`) =>
	`${count} ${count === 1 ? one : many}`;

// A match shown as the tag or line it is, from the file it is in.
const line = (kind, from, text) => ({
	kind,
	text,
	where: { from, before: "", match: text, after: "" },
});

// A long address, such as an icon written inline as data, cut short.
const short = (url) => (url.length > 120 ? `${url.slice(0, 117)}…` : url);

/**
 * Each thing a site can offer, found or not, from what `offers` read.
 * `favicon` is the tab's own icon, which the browser loads from
 * /favicon.ico when the page names none.
 */
export function offered(page, favicon) {
	const {
		url,
		meta = [],
		links = [],
		data = [],
		worker,
		robots,
		sitemap,
	} = page;
	const has = (link, token) => link.rel.includes(token);

	const og = meta.filter(({ key }) => key.startsWith("og:"));
	const ogFound = og.some(
		({ key }) => key === "og:title" || key === "og:image",
	);
	const x = meta.filter(({ key }) => key.startsWith("twitter:"));
	const card = x.find(({ key }) => key === "twitter:card")?.content;

	const feeds = links.filter(
		(link) => has(link, "alternate") && link.type in FEEDS,
	);
	const formats = [...new Set(feeds.map(({ type }) => FEEDS[type]))];
	const manifest = links.find((link) => has(link, "manifest"));
	const icons = links.filter((link) => has(link, "icon"));
	const touch = links.filter(
		(link) =>
			has(link, "apple-touch-icon") ||
			has(link, "apple-touch-icon-precomposed"),
	);

	const rules = robots
		? robots.text.split(/\r?\n/).filter((text) => RULE.test(text))
		: [];
	const listed = rules.filter((text) => SITEMAP_LINE.test(text));
	const mapped = sitemap && /<(urlset|sitemapindex)\b/.test(sitemap.text);
	const types = [...new Set(data.flatMap(({ types }) => types))];

	const tags = (found) => found.map(({ tag }) => line("Meta tag", url, tag));
	const linked = (found, kind = "Link") =>
		found.map(({ tag }) => line(kind, url, tag));

	return [
		{
			id: "open-graph",
			name: "Open Graph",
			website: "https://ogp.me",
			found: ogFound,
			summary: ogFound ? plural(og.length, "tag") : "",
			evidence: ogFound ? tags(og) : [],
		},
		{
			id: "x-card",
			name: "X card",
			website:
				"https://developer.x.com/en/docs/x-for-websites/cards/overview/abouts-cards",
			found: x.length > 0,
			summary: card || (x.length ? plural(x.length, "tag") : ""),
			evidence: tags(x),
		},
		{
			id: "feed",
			name: "RSS or Atom feed",
			website: "https://www.rssboard.org/rss-specification",
			found: feeds.length > 0,
			summary:
				feeds.length > 1 ? plural(feeds.length, "feed") : (formats[0] ?? ""),
			evidence: linked(feeds),
		},
		{
			id: "manifest",
			name: "Web app manifest",
			website:
				"https://developer.mozilla.org/docs/Web/Progressive_web_apps/Manifest",
			found: Boolean(manifest),
			summary: manifest ? "Installable" : "",
			evidence: manifest ? linked([manifest]) : [],
		},
		{
			id: "service-worker",
			name: "Service worker",
			website: "https://developer.mozilla.org/docs/Web/API/Service_Worker_API",
			found: Boolean(worker),
			summary: worker ? "Registered" : "",
			evidence: worker ? [line("Script", worker, worker)] : [],
		},
		{
			id: "sitemap",
			name: "Sitemap",
			website: "https://www.sitemaps.org",
			found: listed.length > 0 || Boolean(mapped),
			summary: listed.length ? "In robots.txt" : mapped ? "sitemap.xml" : "",
			evidence: listed.length
				? listed.map((text) => line("robots.txt", robots.from, text.trim()))
				: mapped
					? [
							line(
								"File",
								sitemap.from,
								/<(urlset|sitemapindex)\b[^>]*>/
									.exec(sitemap.text)[0]
									.slice(0, 160),
							),
						]
					: [],
		},
		{
			id: "robots",
			name: "robots.txt",
			website: "https://www.robotstxt.org",
			found: rules.length > 0,
			summary: rules.length ? plural(rules.length, "rule") : "",
			evidence: rules
				.slice(0, 20)
				.map((text) => line("Rule", robots.from, text.trim())),
		},
		{
			id: "structured-data",
			name: "Structured data",
			website: "https://schema.org",
			found: data.length > 0,
			summary: types.length
				? types.slice(0, 2).join(", ") +
					(types.length > 2 ? ` +${types.length - 2}` : "")
				: data.length
					? "JSON-LD"
					: "",
			evidence: data.map(({ types, text }) =>
				line(types[0] ?? "JSON-LD", url, text),
			),
		},
		{
			id: "favicon",
			name: "Favicon",
			website: "https://developer.mozilla.org/docs/Glossary/Favicon",
			found: icons.length > 0 || Boolean(favicon),
			summary: icons.length
				? plural(icons.length, "icon")
				: favicon
					? "The tab's icon"
					: "",
			evidence: icons.length
				? linked(icons)
				: favicon
					? [{ kind: "The tab's icon", text: short(favicon) }]
					: [],
		},
		{
			id: "apple-touch-icon",
			name: "Apple touch icon",
			website:
				"https://developer.apple.com/documentation/webkit/configuring-web-applications",
			found: touch.length > 0,
			summary: touch.length ? plural(touch.length, "icon") : "",
			evidence: linked(touch),
		},
	];
}
