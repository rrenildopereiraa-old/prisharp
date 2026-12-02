import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

test("ten hosts and servers, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// headers as dnnsoftware.com, varnish-cache.org, litespeedtech.com,
	// orchardcore.net and a site on Hostinger send them
	assert.deepEqual(found({ server: "awselb/2.0" }), ["Amazon Web Services"]);
	assert.deepEqual(found({ "x-amz-apigw-id": "abc=" }), [
		"Amazon Web Services",
	]);
	assert.deepEqual(
		found({ via: "1.1 varnish (Varnish/6.0)", "x-varnish": "3964200" }),
		["Varnish 6.0"],
	);
	assert.deepEqual(found({ "x-varnish": "32770 3" }), ["Varnish"]);
	assert.deepEqual(found({ server: "LiteSpeed" }), ["LiteSpeed"]);
	assert.deepEqual(found({ server: "LiteSpeed/1.8.3 Open" }), [
		"LiteSpeed 1.8.3",
	]);
	assert.deepEqual(found({ "x-litespeed-cache": "hit" }), ["LiteSpeed"]);
	assert.deepEqual(found({ server: "Microsoft-IIS/10.0" }), ["IIS 10.0"]);
	assert.deepEqual(
		found({ server: "hcdn", "x-hcdn-request-id": "40e2b2bd-phx-edge12" }),
		["Hostinger"],
	);
});

test("look-alike headers claim none of the ten", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// Fastly's Varnish fork sends X-Varnish and a plain varnish Via
	assert.deepEqual(
		found({
			"x-fastly-request-id": "abc",
			"x-varnish": "123 456",
			via: "1.1 varnish",
		}),
		["Fastly"],
	);
	// a load balancer that only borrows the word, a request id any app sends
	assert.deepEqual(found({ server: "my-awselb-proxy" }), []);
	assert.deepEqual(found({ "x-amzn-requestid": "abc" }), []);
	assert.deepEqual(found({ server: "Microsoft-HTTPAPI/2.0" }), []);
	assert.deepEqual(found({ server: "hcdn-proxy" }), []);
	assert.deepEqual(found({ "x-varnish": "cached" }), []);
});

test("Caddy, from the server and proxy headers it sends", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// caddyserver.com, and zeabur.com behind it
	assert.deepEqual(found({ server: "Caddy" }), ["Caddy"]);
	assert.deepEqual(found({ via: "1.1 Caddy" }), ["Caddy"]);
	// a server or proxy that only has the word in another name
	assert.deepEqual(found({ server: "caddyshack" }), []);
	assert.deepEqual(found({ via: "1.1 Caddyshack-proxy" }), []);
});
