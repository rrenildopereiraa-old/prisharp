import { test } from "vite-plus/test";
import { finds } from "../helpers.js";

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
