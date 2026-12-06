import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("monitoring tools, from their agents", () => {
	finds([
		{
			name: "TrackJS",
			version: "3.10.4",
			page: { js: { "TrackJS.version": "3.10.4" } },
		},
		{
			name: "TrackJS",
			page: { resources: ["https://cdn.trackjs.com/agent/v3/latest/t.js"] },
		},
		{ name: "Raygun", page: { js: { rg4js: true } } },
		{
			name: "Raygun",
			page: { resources: ["https://cdn.raygun.io/raygun4js/raygun.min.js"] },
		},
		{ name: "Honeybadger", page: { js: { "Honeybadger.notify": true } } },
		{
			name: "Honeybadger",
			page: {
				resources: ["https://js.honeybadger.io/v6.10/honeybadger.min.js"],
			},
		},
		{ name: "Dynatrace", page: { js: { "dtrum.enable": true } } },
		{
			name: "Dynatrace",
			page: {
				resources: [
					"https://shop.example.com/ruxitagentjs_ICA7NVfqrux_10349261020121938.js",
				],
			},
		},
		{ name: "SpeedCurve", page: { js: { LUX_ae: true } } },
		{
			name: "SpeedCurve",
			page: { resources: ["https://cdn.speedcurve.com/js/lux.js?id=123"] },
		},
		{ name: "Grafana Faro", page: { js: { "faro.api": true } } },
		{
			name: "Grafana Faro",
			page: {
				resources: [
					"https://faro-collector-prod-us-central-0.grafana.net/collect/aba60c55",
				],
			},
		},
		{ name: "OpenReplay", page: { js: { __OPENREPLAY__: true } } },
		{
			name: "OpenReplay",
			page: { resources: ["https://api.openreplay.com/ingest/v1/web/start"] },
		},
		{
			name: "Elastic APM",
			page: { js: { "elasticApm.serviceFactory": true } },
		},
		{
			name: "Elastic APM",
			page: {
				resources: [
					"https://unpkg.com/@elastic/apm-rum@5/dist/bundles/elastic-apm-rum.umd.min.js",
				],
			},
		},
	]);
});

test("Airbrake, from its notifier and where it sends errors", () => {
	finds([
		{ name: "Airbrake", page: { js: { "Airbrake.Notifier": true } } },
		{
			name: "Airbrake",
			page: { resources: ["https://cdn.jsdelivr.net/npm/@airbrake/browser"] },
		},
		{
			name: "Airbrake",
			page: {
				resources: [
					"https://api.airbrake.io/api/v3/projects/123/notices?key=abc",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({ resources: ["https://www.airbrake.io/pricing"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Airbrake"));
});

test("Pingdom RUM, from its script and the version its beacon sends", () => {
	finds([
		{
			name: "Pingdom RUM",
			page: { resources: ["https://rum-static.pingdom.net/prum.min.js"] },
		},
		{
			name: "Pingdom RUM",
			page: {
				resources: [
					"https://rum-static.pingdom.net/pa-5b345aa40053dd00160000b1.js",
				],
			},
		},
		{
			name: "Pingdom RUM",
			version: "1.4.1",
			page: {
				resources: [
					"https://rum-collector-2.pingdom.net/img/beacon.gif?id=5251d805abe53dd14b000000&s=nt&rV=0&v=1.4.1",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({
				resources: [
					"https://www.pingdom.com/wp-content/themes/pingdom/js/main.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Pingdom RUM")));
});

test("Bugsnag, from its client and where it sends sessions", () => {
	finds([
		{
			name: "Bugsnag",
			version: "9.1.0",
			page: { js: { "Bugsnag._client._notifier.version": "9.1.0" } },
		},
		{ name: "Bugsnag", page: { js: { "Bugsnag.notifyException": true } } },
		{
			name: "Bugsnag",
			page: { resources: ["https://sessions.bugsnag.com/"] },
		},
		{
			name: "Bugsnag",
			page: {
				resources: ["https://d2wy8f7a9ursnm.cloudfront.net/bugsnag-3.min.js"],
			},
		},
		{
			name: "Bugsnag",
			page: {
				resources: [
					"https://assets-production.dnsimple.com/assets/@bugsnag--js-fb6d35fd.js",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({
				resources: ["https://www.bugsnag.com/blog/"],
				js: { Bugsnag: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Bugsnag")));
});

test("Rollbar, from its snippet and the versioned script it loads", () => {
	finds([
		{ name: "Rollbar", page: { js: { "_rollbarConfig.accessToken": "abc" } } },
		{
			name: "Rollbar",
			version: "4.1.0",
			page: {
				resources: [
					"https://cdn.rollbar.com/rollbarjs/refs/tags/v4.1.0/rollbar.min.js",
				],
			},
		},
		{
			name: "Rollbar",
			page: { resources: ["https://api.rollbar.com/api/1/item/"] },
		},
	]);
	// a scrollbar, or a site's own file named after Rollbar, is not Rollbar
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/js/perfect-scrollbar.min.js",
					"https://example.com/js/scrollbar.js",
					"https://www.wyze.com/cdn/shop/t/766/assets/custom-rollbar-min.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Rollbar")));
});

test("Zipkin, Datadog Logs and Boomerang's loader", () => {
	finds([
		{
			name: "Zipkin",
			page: { headers: { "x-b3-traceid": "3570d98c5a52ef8e1a0536329305c425" } },
		},
		{
			name: "Zipkin",
			page: {
				resources: [
					"https://www.nike.com/static/experience/shop-components/public/npm.zipkin.chunk.2e78cb.js",
				],
			},
		},
		{
			name: "Datadog",
			version: "6.7.0",
			page: { js: { "DD_LOGS.version": "6.7.0" } },
		},
		{ name: "Boomerang", page: { js: { BOOMR_mq: true } } },
	]);
});

test("Zipkin is not found from another trace header or a file named after it", () => {
	const found = names(
		detect(
			page({
				headers: { "x-b3-traceid": "not-a-trace", "x-trace-id": "abc" },
				resources: ["https://example.com/blog/zipkin-vs-jaeger.html"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Zipkin"), found.join(", "));
});
