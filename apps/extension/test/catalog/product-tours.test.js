import { test } from "vite-plus/test";
import { finds } from "../helpers.js";

test("product tours and feedback surveys, from the scripts they load", () => {
	finds([
		{
			name: "Appcues",
			page: { resources: ["https://fast.appcues.com/73984.js"] },
		},
		{
			name: "Userpilot",
			version: "1.8.37",
			page: {
				resources: ["https://js.userpilot.io/sdk/version/1.8.37/app.js"],
			},
		},
		{
			name: "Userpilot",
			page: { resources: ["https://js.userpilot.io/sdk/latest.js"] },
		},
		{
			name: "WalkMe",
			page: {
				resources: [
					"https://eu-cdn.walkme.com/users/40a2e45a97ea4609bedd5df31a46a24f/walkme_40a2e45a97ea4609bedd5df31a46a24f_https.js",
				],
			},
		},
		{
			name: "Chameleon",
			page: {
				resources: [
					"https://fast.trychameleon.com/messo/S81l30GKEAEg0lVvoPxjgZH2I2VJXaEsGpSwG8N8zmqtJ4-1HFTyk-BsCqJyX7n5fV70OO/messo.min.js",
				],
			},
		},
		{
			name: "Navattic",
			page: {
				resources: [
					"https://js.navattic.com/sdk.js?key=pkey_cm34kfo6g00onrs3b37ac1gyi",
				],
			},
		},
		{
			name: "Storylane",
			page: { resources: ["https://js.storylane.io/js/v1/storylane.js"] },
		},
		{
			name: "Medallia",
			page: {
				resources: [
					"https://resources.digital-cloud-west.medallia.com/wdcwest/280885/onsite/embed.js",
				],
			},
		},
		{
			name: "Usabilla",
			page: { resources: ["https://w.usabilla.com/5f7593a51496.js?lv=1"] },
		},
		{
			name: "Survicate",
			page: {
				resources: [
					"https://survey.survicate.com/workspaces/345b9209909deb5ddc63e14cbed02c7a/web_surveys.js",
				],
			},
		},
	]);
});
