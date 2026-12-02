import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { badge } from "../../src/background/badge.js";
import { firefox } from "../../scripts/firefox.mjs";
import { page } from "../helpers.js";

const manifest = JSON.parse(
	readFileSync(new URL("../../manifest.json", import.meta.url), "utf8"),
);

test("the count is off until asked for: site access is optional only", () => {
	assert.equal(manifest.host_permissions, undefined);
	assert.deepEqual(manifest.optional_host_permissions, ["<all_urls>"]);
	assert.ok(!manifest.permissions.includes("tabs"));
});

test("the badge shows the count, and nothing when none was found", () => {
	assert.equal(badge(0), "");
	assert.equal(badge(7), "7");
	assert.equal(badge(99), "99");
	assert.equal(badge(140), "99+");
});

test("Firefox keeps the count in a background script of its own", () => {
	const gecko = firefox(manifest);
	assert.deepEqual(gecko.background, {
		scripts: ["src/background/count.js"],
		type: "module",
	});
	assert.deepEqual(gecko.optional_host_permissions, ["<all_urls>"]);
	assert.ok(!gecko.permissions.includes("offscreen"));
});

// A browser with two sites open before Prisharp was installed, and the count
// already allowed, as after an update or a reinstall.
test("installed with the count on, the tabs already open get it", async () => {
	const listeners = {};
	const on = (name) => ({
		addListener: (listener) => {
			listeners[name] = listener;
		},
	});
	const tabs = [
		{ id: 1, url: "https://example.com/" },
		{ id: 2, url: "https://example.org/" },
		{ id: 3, url: "chrome://extensions/" },
	];
	const badges = {};
	globalThis.chrome = {
		runtime: { onInstalled: on("installed") },
		tabs: {
			query: async () => tabs,
			get: async (id) => tabs.find((tab) => tab.id === id),
			onUpdated: on("updated"),
		},
		permissions: {
			contains: async () => true,
			onAdded: on("added"),
			onRemoved: on("removed"),
		},
		scripting: {
			executeScript: async ({ target }) => [
				{
					result: page({
						url: tabs.find((tab) => tab.id === target.tabId).url,
						headers: { "x-vercel-id": "iad1::abc" },
					}),
				},
			],
		},
		action: {
			setBadgeBackgroundColor: async () => {},
			setBadgeTextColor: async () => {},
			setBadgeText: async ({ tabId, text }) => {
				badges[tabId] = text;
			},
		},
	};
	try {
		await import("../../src/background/count.js");
		await listeners.installed({ reason: "install" });
		await new Promise((resolve) => setTimeout(resolve, 50));
		assert.deepEqual(badges, { 1: "1", 2: "1" });
	} finally {
		delete globalThis.chrome;
	}
});
