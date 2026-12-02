import { ACCESS, counting, show as badge } from "../background/badge.js";
import { collect, offers } from "../page/collect.js";
import { detect, probes } from "../engine/detect.js";
import { icons } from "../catalog/icons.js";
import { GROUPINGS, grouped, short } from "./groups.js";
import { markdown } from "./markdown.js";
import { offered } from "../engine/offers.js";
import { outline } from "../page/outline.js";
import { packages } from "./packages.js";
import { set, setting } from "./settings.js";
import { symbol } from "./symbols.js";
import { brands, categories, technologies } from "../catalog/catalog.js";

const $ = (id) => document.getElementById(id);

const home = $("home");
const detail = $("detail");
const settings = $("settings");
const pages = [home, detail, settings];
const status = $("status");
const list = $("list");
const grouping = $("grouping");
const group = $("group");
const copies = $("copies");
const copy = $("copy");
const copyEvidence = $("copy-evidence");
const count = $("count");
const showCopy = $("show-copy");
const showInspect = $("show-inspect");
const showOffers = $("show-offers");
const offersSection = $("offers");

// The tab the popup read, for "Show on page".
let tabId;

// A square button with only an icon: Settings and Close.
const ICON =
	"d:f ai:c jc:c fs:0 w:8 h:8 bw:0 p:0 bg:transparent c:hint c:p h:c:label fv:os:s fv:ow:2 fv:oc:focus";

// A quiet button that reads as text: Copy, Copy the list.
const TEXT =
	"d:if ai:c g:2 bw:0 p:0 bg:transparent c:accent ff:mono fs:xs c:p h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

// Back to the page before, in the hint's color: "All 7", "Back".
const BACK = TEXT.replace("c:accent", "c:hint h:c:label").replace(
	" h:td:u",
	"",
);
const BACK_SIZE = " h:8";

// A technology's row in the list.
const ROW =
	"d:f ai:c g:4 w:100% h:12 px:1 bw:0 bg:transparent c:label ff:mono fs:xs ta:l td:none c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// A technology's row inside a group: lower, beside the group's name.
const SUBROW =
	"d:f ai:c g:3 w:100% min-h:10 px:1 bw:0 bg:transparent c:label ff:mono fs:xs ta:l td:none c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// One of a brand's technologies, named under the brand on its shared row.
const MEMBER =
	"bw:0 p:0 bg:transparent c:hint ff:mono fs:xs ta:l c:p h:c:label h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

// The menu that picks how the list is grouped.
const SELECT =
	"a:none h:7 pl:2 pr:6 bw:1 bc:rim bg:raised c:label ff:mono fs:xs c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

// A row of what the site offers, found: lower than a technology's.
const OFFER =
	"d:f ai:c g:3 w:100% h:10 px:1 bw:0 bg:transparent c:label ff:mono fs:xs ta:l c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// A switch drawn as one of prisharp.com's keys: raised and white with "Off",
// filled with the accent with "On".
const KEY =
	"min-w:11 h:6 px:2 bw:1 ff:mono fs:xs c:p a:s:98 tp:a tdu:150 @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";
const KEY_STATE = {
	off: "bc:rim bg:raised c:hint bs-o:key h:c:label",
	on: "bc:edge bg:accent c:on-fill bs-o:key-fill",
};

// One choice of a setting with several, chosen or not.
const OPTION = "p:r d:f ai:c h:6 px:2 fs:xs c:p fw:os:s fw:ow:2 fw:oc:focus";
const OPTION_STATE = {
	off: "bg:transparent c:hint h:c:label",
	on: "bg:accent/10 c:accent",
};

// A section's heading, a setting's row, and a link at the foot of the page.
const SECTION = "m:0 mb:1 fs:xs fw:400 c:hint";
const SETTING = "d:f ai:c g:3 min-h:12 bbw:1 bbc:line";
const FOOTER =
	"c:hint td:none h:c:label h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

const label = (tech) => [tech.name, tech.version].filter(Boolean).join(" ");

for (const element of document.querySelectorAll("[data-symbol]")) {
	element.append(symbol(element.dataset.symbol, "d:b w:100% h:100%"));
}
for (const element of document.querySelectorAll("[data-icon]")) {
	element.className = ICON;
}
for (const element of document.querySelectorAll("[data-text]")) {
	element.className = TEXT;
}
for (const element of document.querySelectorAll("[data-back]")) {
	element.className = BACK + BACK_SIZE;
}
for (const element of document.querySelectorAll("[data-section]")) {
	element.className = SECTION;
}
for (const element of document.querySelectorAll("[data-setting]")) {
	element.className = SETTING;
}
for (const element of document.querySelectorAll("[data-select]")) {
	element.className = SELECT;
}
for (const element of document.querySelectorAll("[data-footer]")) {
	element.className = FOOTER;
}
for (const button of document.querySelectorAll("[data-close]")) {
	button.addEventListener("click", () => window.close());
}

// The theme: the browser's, or the one picked in Settings. The colors are
// built on light-dark(), so the page's color-scheme is all that turns them.
const prefersDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () =>
	setting("theme") === "dark" ||
	(setting("theme") === "auto" && prefersDark.matches);

function applyTheme() {
	const theme = setting("theme");
	document.documentElement.style.colorScheme = theme === "auto" ? "" : theme;
	for (const img of document.querySelectorAll("img[data-logo]")) {
		img.src =
			isDark() && img.dataset.dark ? img.dataset.dark : img.dataset.light;
	}
}
applyTheme();
prefersDark.addEventListener("change", applyTheme);

// The logo Prisharp ships for the technology, and its first letter when it
// has none or the logo fails to load. Logos come from the extension itself,
// so the popup asks no other server for them. Each logo sits 2px inside its
// box, so the edges of the wide ones are not cut off where they meet it.
function icon(tech, size) {
	const name = tech.icon ?? tech.id;
	const letter = () => {
		const span = document.createElement("span");
		span.className = `${size} d:f ai:c jc:c fs:0 bg:well ff:sans fs:md c:hint`;
		span.textContent = tech.name[0];
		return span;
	};
	if (!(name in icons)) return letter();

	const img = document.createElement("img");
	img.className = `d:b fs:0 ${size} p:calc(0.125rem)`;
	img.alt = "";
	img.decoding = "async";
	img.dataset.logo = "";
	img.dataset.light = `/assets/icons/tech/${name}.svg`;
	if (icons[name]) img.dataset.dark = `/assets/icons/tech/${name}-dark.svg`;
	img.src = isDark() && img.dataset.dark ? img.dataset.dark : img.dataset.light;
	img.addEventListener("error", () => img.replaceWith(letter()));
	return img;
}

const EASE = "cubic-bezier(0.2, 0, 0, 1)";
const still = matchMedia("(prefers-reduced-motion: reduce)");
const main = document.querySelector("main");

// Makes a change, then eases the popup's height from the old size to the
// new one. Chrome sizes the popup to its content, so the window follows.
// Nothing moves under reduced motion.
function resize(change) {
	const before = main.getBoundingClientRect().height;
	change();
	if (still.matches) return;
	const after = main.getBoundingClientRect().height;
	if (Math.abs(before - after) > 1) {
		main.animate(
			[
				{ height: `${before}px`, overflow: "hidden" },
				{ height: `${after}px`, overflow: "hidden" },
			],
			{ duration: 260, easing: EASE },
		);
	}
}

// Shows one page, easing the popup to its height, and slides the page in.
function go(page, from = "translateY(4px)", change = () => {}) {
	resize(() => {
		for (const other of pages) other.hidden = other !== page;
		change();
	});
	if (still.matches) return;
	page.animate(
		[
			{ opacity: 0, transform: from },
			{ opacity: 1, transform: "none" },
		],
		{ duration: 220, easing: EASE },
	);
}

// Back to the list from a technology or the settings, by its button or
// Escape, with focus on what opened the page.
let returnTo = null;

function goHome() {
	go(home, "translateX(-16px)");
	returnTo?.focus();
}

document.addEventListener("keydown", (event) => {
	if (event.key !== "Escape" || !home.hidden) return;
	event.preventDefault();
	goHome();
});
$("back").addEventListener("click", goHome);
$("settings-back").addEventListener("click", goHome);

const copied = (button, text) => {
	const caption = button.querySelector("[data-caption]");
	const original = caption.textContent;
	void navigator.clipboard.writeText(text).then(() => {
		caption.textContent = "Copied";
		setTimeout(() => {
			caption.textContent = original;
		}, 1500);
	});
};

// What a technology brings in, among what was found: "+ React".
const brings = (tech, all) =>
	(tech.implies ?? [])
		.map((id) => all.find((other) => other.id === id)?.name)
		.filter(Boolean);

function tag(text, classes) {
	const span = document.createElement("span");
	span.className = `py:px px:2 ${classes}`;
	span.textContent = text;
	return span;
}

// Where a match came from, short: the page itself by its address, another
// file on its site by its path, another site's by its address, without the
// query.
function source(where, pageUrl) {
	if (where.count !== undefined) {
		return where.count === 1 ? "1 on the page" : `${where.count} on the page`;
	}
	if (where.from === "window") return "window";
	try {
		const url = new URL(where.from);
		const page = new URL(pageUrl);
		if (
			url.host === page.host &&
			url.href !== page.href &&
			url.pathname !== "/"
		) {
			return url.pathname.slice(1);
		}
		return `${hostOf(url.href)}${url.pathname}`;
	} catch {
		return where.from;
	}
}

// Outlines a match's elements on the page, from the extension's own world.
function inspect(tech, where) {
	if (tabId === undefined) return;
	void chrome.scripting
		.executeScript({
			target: { tabId },
			func: outline,
			args: [where.elements, label(tech)],
		})
		.catch(() => {});
}

// A match on a row of its own: its kind and where it came from on a quiet
// line, with "Show on page" when it is on elements, then what matched, in
// the accent, with a little of the text around it.
function evidenceItem(tech, { kind, text, value, where }, pageUrl) {
	const item = document.createElement("li");
	item.className = "d:f fd:c g:1 py:3 px:1 bbw:1 bbc:line";

	const top = document.createElement("span");
	top.className = "d:f ai:c g:2 min-w:0";
	const meta = document.createElement("span");
	meta.className = where ? "fs:0 c:hint" : "c:hint wb:ba";
	meta.textContent = value === undefined || where ? kind : `${kind} · ${value}`;
	top.append(meta);

	if (where?.from || where?.count !== undefined) {
		const from = document.createElement("span");
		from.className = "fg:1 min-w:0 c:hint o:h to:e ws:nw";
		from.textContent = source(where, pageUrl);
		if (where.from) from.title = where.from;
		top.append(from);
	}
	if (where?.elements?.length && setting("showInspect")) {
		const button = document.createElement("button");
		button.type = "button";
		button.className = `${TEXT} fs:0`;
		button.textContent = "Show on page";
		button.setAttribute(
			"aria-label",
			`Show ${kind.toLowerCase()} ${text} on the page`,
		);
		button.addEventListener("click", () => inspect(tech, where));
		top.append(button);
	}

	const code = document.createElement("code");
	const match = document.createElement("span");
	match.className = "bg:accent/10 c:accent";
	if (where) {
		code.className = "d:b ff:mono fs:xs ws:p o:h to:e";
		match.textContent = where.match;
		code.append(where.before, match, where.after);
		code.title = `${where.before}${where.match}${where.after}`;
	} else {
		code.className = "as:fs ff:mono fs:xs wb:ba";
		match.textContent = text;
		code.append(match);
	}

	item.append(top, code);
	return item;
}

// The page for one technology, or one thing the site offers: its name and
// badge, its tags, every match, and a link to learn more.
function view(tech, { back, badge, tags, heading }, row) {
	$("back-label").textContent = back;
	$("name").textContent = tech.name;
	$("badge").replaceChildren(badge);
	$("tags").replaceChildren(...tags);
	$("evidence-heading").textContent = heading;

	const matches = tech.evidence.length;
	$("evidence-count").textContent =
		matches === 1 ? "1 match" : `${matches} matches`;
	$("evidence").replaceChildren(
		...tech.evidence.map((item) => evidenceItem(tech, item, pageUrl)),
	);

	const website = $("website");
	website.href = tech.website;
	website.textContent = `${hostOf(tech.website)} ↗`;

	copyEvidence.onclick = () =>
		copied(
			copyEvidence,
			[
				label(tech),
				...tech.evidence.map(
					({ kind, text, value, where }) =>
						`${kind}: ${text}${value === undefined ? "" : ` (${value})`}${
							where?.from ? ` in ${where.from}` : ""
						}`,
				),
			].join("\n"),
		);

	returnTo = row;
	go(detail, "translateX(16px)");
	$("back").focus();
}

function open(tech, all, row) {
	const implied = brings(tech, all);
	const tags = [
		tech.version && tag(`v${tech.version}`, "bg:accent/10 c:accent"),
		tag(tech.category, "bw:1 bc:line c:hint"),
		tech.brand &&
			tag(
				brands.find((brand) => brand.id === tech.brand).name,
				"bw:1 bc:line c:hint",
			),
		...implied.map((name) => tag(`+ ${name}`, "bw:1 bc:line c:hint")),
	].filter(Boolean);
	if (tech.version)
		tags[0].setAttribute("aria-label", `Version ${tech.version}`);
	view(
		tech,
		{
			back: `All ${all.length}`,
			badge: icon(tech, "w:8 h:8"),
			tags,
			heading: "Found in the page",
		},
		row,
	);
}

// A tick in the accent for what the site offers, a cross in the hint for
// what it doesn't, each named for screen readers.
function mark(found, size) {
	const svg = symbol(
		found ? "check" : "close",
		`d:b fs:0 ${size} ${found ? "c:accent" : "c:hint"}`,
	);
	svg.removeAttribute("aria-hidden");
	svg.setAttribute("role", "img");
	svg.setAttribute("aria-label", found ? "Found" : "Not found");
	return svg;
}

function openOffer(item, row) {
	view(
		item,
		{
			back: "Back",
			badge: mark(true, "w:8 h:8"),
			tags: [
				tag(item.summary, "bg:accent/10 c:accent"),
				tag("What the site offers", "bw:1 bc:line c:hint"),
			],
			heading: "What was found",
		},
		row,
	);
}

// One thing the site can offer: found, a row that opens what was found;
// not found, a quiet row with a cross.
function offerRow(item) {
	const li = document.createElement("li");
	li.className = "bbw:1 bbc:line";
	const name = document.createElement("span");
	name.className = `min-w:0 o:h to:e ws:nw ${item.found ? "c:label" : "c:hint"}`;
	name.textContent = item.name;
	const spacer = document.createElement("span");
	spacer.className = "fg:1";
	const parts = [mark(item.found, "w:4 h:4"), name, spacer];

	if (!item.found) {
		const row = document.createElement("span");
		row.className = "d:f ai:c g:3 h:10 px:1 fs:xs";
		row.append(...parts);
		li.append(row);
		return li;
	}
	const summary = document.createElement("span");
	summary.className = "fs:0 max-w:36 c:hint o:h to:e ws:nw";
	summary.textContent = item.summary;
	const button = document.createElement("button");
	button.type = "button";
	button.className = OFFER;
	button.setAttribute(
		"aria-label",
		`${item.name}, ${item.summary}. Show what was found`,
	);
	button.append(...parts, summary);
	button.addEventListener("click", () => openOffer(item, button));
	li.append(button);
	return li;
}

// What the site offers, read once when its section is on: the page's own
// tags, then robots.txt and sitemap.xml.
let offerTab = null;
let offerItems = null;

async function readOffers() {
	if (!offerTab || offerItems) return;
	const tab = offerTab;
	let page;
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: offers,
		});
		page = result.result;
	} catch {
		return;
	}
	if (!page || offerItems) return;
	offerItems = offered(page, tab.favIconUrl);
	const found = offerItems.filter((item) => item.found).length;
	$("offers-count").textContent = `${found} of ${offerItems.length}`;
	$("offers-list").replaceChildren(...offerItems.map(offerRow));
	paintOffers();
}

function paintOffers() {
	const hide = !setting("showOffers") || !offerItems;
	if (offersSection.hidden === hide) return;
	if (home.hidden) offersSection.hidden = hide;
	else resize(() => (offersSection.hidden = hide));
}

// A technology's row opens its evidence: its logo, its name in the serif,
// and its category. The version is on its own page.
function row(tech, all) {
	const item = document.createElement("li");
	item.className = "bbw:1 bbc:line";

	const button = document.createElement("button");
	button.type = "button";
	button.className = ROW;
	button.setAttribute(
		"aria-label",
		`${label(tech)}, ${tech.category}. Show the evidence`,
	);

	const name = document.createElement("span");
	name.className = "min-w:0 ff:sans fs:xl lh:1 c:label o:h to:e ws:nw";
	name.textContent = tech.name;
	const spacer = document.createElement("span");
	spacer.className = "fg:1";
	const category = document.createElement("span");
	category.className = "fs:0 c:hint ws:nw";
	category.textContent = tech.category;

	button.append(icon(tech, "w:5 h:5"), name, spacer, category);
	button.addEventListener("click", () => open(tech, all, button));
	item.append(button);
	return item;
}

// A technology's row inside a group: its logo and name, short under its
// brand, with its category under it when the group is a brand's.
function subrow(tech, all, brand) {
	const button = document.createElement("button");
	button.type = "button";
	button.className = SUBROW;
	button.setAttribute(
		"aria-label",
		`${label(tech)}, ${tech.category}. Show the evidence`,
	);
	const name = document.createElement("span");
	name.className = "min-w:0 ff:sans fs:lg lh:1 c:label o:h to:e ws:nw";
	name.textContent = brand ? short(tech, brand) : tech.name;
	if (group.value !== "brand") {
		button.append(icon(tech, "w:5 h:5"), name);
	} else {
		const text = document.createElement("span");
		text.className = "d:f fd:c g:1 min-w:0 py:2";
		const category = document.createElement("span");
		category.className = "c:hint o:h to:e ws:nw";
		category.textContent = tech.category;
		text.append(name, category);
		button.append(icon(tech, "w:5 h:5"), text);
	}
	button.addEventListener("click", () => open(tech, all, button));
	return button;
}

// A brand's technologies in one category, on one row: the brand's logo and
// name, and each technology's short name, which opens its evidence.
function brandRow(brand, techs, all) {
	const row = document.createElement("div");
	row.className = "d:f ai:c g:3 min-h:10 py:2 px:1";
	const names = document.createElement("span");
	names.className = "d:f fw:w ai:c g:1";
	for (const [index, tech] of techs.entries()) {
		if (index > 0) {
			const dot = document.createElement("span");
			dot.className = "c:hint";
			dot.setAttribute("aria-hidden", "true");
			dot.textContent = "·";
			names.append(dot);
		}
		const button = document.createElement("button");
		button.type = "button";
		button.className = MEMBER;
		button.textContent = short(tech, brand);
		button.setAttribute("aria-label", `${label(tech)}. Show the evidence`);
		button.addEventListener("click", () => open(tech, all, button));
		names.append(button);
	}
	const text = document.createElement("span");
	text.className = "d:f fd:c g:1 min-w:0";
	const name = document.createElement("span");
	name.className = "ff:sans fs:lg lh:1 c:label";
	name.textContent = brand.name;
	text.append(name, names);
	row.append(icon(brand, "w:5 h:5"), text);
	return row;
}

// A group: its name and count on the left, its rows on the right.
function groupItem({ label: name, count, brand, rows }, all) {
	const item = document.createElement("li");
	item.className = "d:f bbw:1 bbc:line";
	const head = document.createElement("span");
	head.className = "d:f fd:c g:px w:23 fs:0 pt:3 pb:2 pr:2 pl:1 fs:xs c:hint";
	const title = document.createElement("span");
	title.className = "c:label";
	title.textContent = name;
	head.append(title, String(count));
	const body = document.createElement("ul");
	body.className = "fg:1 min-w:0 m:0 p:0";
	body.setAttribute("aria-label", name);
	for (const [index, entry] of rows.entries()) {
		const li = document.createElement("li");
		if (index > 0) li.className = "btw:1 btc:line";
		li.append(
			entry.tech
				? subrow(entry.tech, all, brand)
				: brandRow(entry.brand, entry.techs, all),
		);
		body.append(li);
	}
	item.append(head, body);
	return item;
}

// The list, grouped the way the menu says.
function paintList() {
	if (!found) return;
	const { all } = found;
	const groups = grouped(all, brands, group.value);
	list.replaceChildren(
		...(group.value === "none"
			? all.map((tech) => row(tech, all))
			: groups.map((entry) => groupItem(entry, all))),
	);
}

// The copy buttons show only when turned on in Settings. As a list, "Copy
// the list" shows only when something found is an npm package.
function paintCopies() {
	const empty = setting("format") !== "markdown" && !packages(found?.all ?? []);
	copies.hidden = !setting("showCopy") || list.hidden || empty;
	copyEvidence.hidden = !setting("showCopy");
}

let found = null;
// The address of the page that was read.
let pageUrl = "";

function show(all, hostname) {
	found = { all, hostname };
	// "7 technologies", the number large in the accent
	const amount = document.createElement("span");
	amount.className = "ff:sans fs:6xl lh:1 c:accent";
	amount.textContent = String(all.length);
	go(home, undefined, () => {
		// the space is for screen readers; flex layout drops it on screen
		status.replaceChildren(
			amount,
			" ",
			all.length === 1 ? "technology" : "technologies",
		);
		paintList();
		list.hidden = false;
		grouping.hidden = false;
		paintCopies();
	});
}

copy.addEventListener("click", () => {
	if (!found) return;
	const { all, hostname } = found;
	copied(
		copy,
		setting("format") === "markdown"
			? markdown(hostname, all, brands, group.value)
			: packages(all),
	);
});

// Settings

function paintSwitch(button, on) {
	button.setAttribute("aria-checked", String(on));
	button.className = `${KEY} ${on ? KEY_STATE.on : KEY_STATE.off}`;
	button.textContent = on ? "On" : "Off";
}

function paintChoice(name) {
	for (const input of document.querySelectorAll(`input[name="${name}"]`)) {
		input.checked = input.value === setting(name);
		input
			.closest("[data-option]")
			.setAttribute(
				"class",
				`${OPTION} ${input.checked ? OPTION_STATE.on : OPTION_STATE.off}`,
			);
	}
}

for (const input of document.querySelectorAll("[data-radio]")) {
	// out of sight, still reached by Tab and the arrow keys
	input.className = "p:a o:0 w:px h:px m:0";
	input.addEventListener("change", () => {
		set(input.name, input.value);
		paintChoice(input.name);
		if (input.name === "theme") applyTheme();
		if (input.name === "format") paintCopies();
	});
}
// a value from an older version falls back to the first grouping
group.value = GROUPINGS.includes(setting("group"))
	? setting("group")
	: GROUPINGS[0];
group.addEventListener("change", () => {
	set("group", group.value);
	resize(paintList);
});

paintChoice("format");
paintChoice("theme");

paintSwitch(showInspect, setting("showInspect"));
showInspect.addEventListener("click", () => {
	set("showInspect", !setting("showInspect"));
	paintSwitch(showInspect, setting("showInspect"));
});

paintSwitch(showOffers, setting("showOffers"));
showOffers.addEventListener("click", () => {
	set("showOffers", !setting("showOffers"));
	paintSwitch(showOffers, setting("showOffers"));
	paintOffers();
	if (setting("showOffers")) void readOffers();
});

paintSwitch(showCopy, setting("showCopy"));
showCopy.addEventListener("click", () => {
	set("showCopy", !setting("showCopy"));
	paintSwitch(showCopy, setting("showCopy"));
	paintCopies();
});

$("version").textContent = `Prisharp ${chrome.runtime.getManifest().version}`;

const openSettings = $("open-settings");
openSettings.addEventListener("click", () => {
	returnTo = openSettings;
	go(settings, "translateX(16px)");
	$("settings-back").focus();
});

// The switch for the count on the toolbar icon. It is on while Prisharp
// holds access to every site, so it shows the browser's own record.
// The tab the popup read, and how many technologies it found, so turning the
// count on shows it on this tab straight away.
let counted;

paintSwitch(count, false);
count.addEventListener("click", () => {
	// Firefox only asks for access straight from the click, before any wait
	const on = count.getAttribute("aria-checked") === "true";
	const change = on
		? chrome.permissions.remove(ACCESS).then((removed) => !removed)
		: chrome.permissions.request(ACCESS);
	void change
		.then((now) => {
			paintSwitch(count, now);
			if (now && counted) void badge(...counted).catch(() => {});
		})
		.catch(() => {});
});

void counting().then((on) => paintSwitch(count, on));

async function run() {
	const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
	const url = tab?.url ? new URL(tab.url) : null;
	if (!url || !/^https?:$/.test(url.protocol)) {
		status.textContent = "Open a website to see what it's built with.";
		return;
	}
	const hostname = url.hostname.replace(/^www\./, "");
	$("host").textContent = hostname;

	let page;
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: collect,
			args: [probes(technologies)],
		});
		page = result.result;
		tabId = tab.id;
		pageUrl = page.url;
	} catch {
		status.textContent = "This browser doesn't let extensions read this page.";
		return;
	}

	// read beside the list, so robots.txt never holds it up
	offerTab = tab;
	if (setting("showOffers")) void readOffers();

	const all = detect(page, technologies, categories);
	// keep the icon's count in step with the list
	counted = [tab.id, all.length];
	if (await counting()) void badge(...counted).catch(() => {});
	if (all.length === 0) {
		status.textContent = "No known technology found on this page.";
		return;
	}
	show(all, hostname);
}

void run();
