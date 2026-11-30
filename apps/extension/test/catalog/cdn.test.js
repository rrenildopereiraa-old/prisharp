import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

test("servers and CDNs, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	assert.deepEqual(found({ server: "nginx/1.27.4" }), ["Nginx 1.27.4"]);
	assert.deepEqual(found({ server: "envoy" }), ["Envoy"]);
	assert.deepEqual(found({ "x-fastly-request-id": "abc" }), ["Fastly"]);
	// a Fastly-style name alone is a hint; with Fastly's Varnish it is proof
	assert.deepEqual(found({ "x-served-by": "cache-lis1490051-LIS" }), []);
	assert.deepEqual(
		found({ "x-served-by": "cache-lis1490051-LIS", via: "1.1 varnish" }),
		["Fastly"],
	);
});

test("library CDNs, from the URLs a page loads its files from", () => {
	const found = (...resources) =>
		names(detect(page({ resources }), technologies));
	assert.deepEqual(
		found(
			"https://cdnjs.cloudflare.com/ajax/libs/fontsource-inter/5.2.8/index.min.css",
		),
		["cdnjs"],
	);
	assert.deepEqual(
		found("https://cdn.jsdelivr.net/npm/marked@15/marked.min.js"),
		["jsDelivr"],
	);
	assert.deepEqual(found("https://unpkg.com/htmx.org@2.0.4"), ["unpkg"]);
	assert.deepEqual(
		found("https://ajax.googleapis.com/ajax/libs/jquery/1.8.2/jquery.min.js"),
		["Google Hosted Libraries"],
	);
	// a CDN's address inside another URL, Google's other APIs on the same
	// host, and hosts that only start with the CDN's name
	assert.deepEqual(
		found(
			"https://example.com/proxy/https://unpkg.com/a.js",
			"https://example.com/?u=https://cdn.jsdelivr.net/npm/a",
			"https://ajax.googleapis.com/maps/api/js",
			"https://unpkg.com.example.com/a.js",
			"https://cdnjs.cloudflare.com.example.com/ajax/libs/a.js",
		),
		[],
	);
});

test("Axeptio's own pictures on imgix are not the site using imgix", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://axeptio.imgix.net/2022/01/64b1005a-e876-41b8-ab0b-5cef6f8a6caf.png",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("imgix"));
});

test("CDNs and firewalls, from the headers they send", () => {
	for (const { headers, name } of [
		{ headers: { server: "AkamaiGHost" }, name: "Akamai" },
		{ headers: { "x-akamai-transformed": "9 - 0 pmb=mRUM,2" }, name: "Akamai" },
		{ headers: { "x-akamai-request-id": "6b851fc" }, name: "Akamai" },
		{
			headers: {
				"x-cache":
					"TCP_MEM_HIT from a23-52-107-122.deploy.akamaitechnologies.com (AkamaiGHost/22.7.1-d04eda59fc1d0839) (-)",
			},
			name: "Akamai",
		},
		{ headers: { server: "keycdn-engine" }, name: "KeyCDN" },
		{ headers: { server: "BunnyCDN-IL1-941" }, name: "Bunny CDN" },
		{ headers: { "cdn-pullzone": "876725" }, name: "Bunny CDN" },
		{
			headers: { "x-azure-ref": "20261129T200246Z-r1f6b7d6499jwkx5hC1CHIxpsg" },
			name: "Azure Front Door",
		},
		{ headers: { server: "Sucuri/Cloudproxy" }, name: "Sucuri" },
		{ headers: { "x-sucuri-id": "20017" }, name: "Sucuri" },
		{ headers: { "x-cdn": "Imperva" }, name: "Imperva" },
		{ headers: { "x-iinfo": "54-73997743-73997751 2NNN" }, name: "Imperva" },
	]) {
		const found = names(detect(page({ headers }), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Fastly and Varnish, from headers that list each cache or carry no version", () => {
	const fastly = names(
		detect(
			page({
				headers: {
					"x-served-by": "cache-chi-klot8100034-CHI, cache-chi-klot8100034-CHI",
					vary: "Accept-Encoding, Fastly-SSL",
				},
			}),
			technologies,
		),
	);
	assert.ok(fastly.includes("Fastly"), fastly.join(", "));
	const varnish = names(
		detect(page({ headers: { via: "1.1 varnish" } }), technologies),
	);
	assert.ok(varnish.includes("Varnish"), varnish.join(", "));
});
