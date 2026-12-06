import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("ad, analytics and search services, from what they load", () => {
	const found = names(
		detect(
			page({
				js: {
					"pbjs.version": "v11.22.0",
					"DD_RUM.version": "6.21.0",
					litHtmlVersions: "1.1.2",
				},
				resources: [
					"https://nuxt.com/_vercel/insights/script.js",
					"https://use.typekit.net/abc.css",
					"https://cdn.cookielaw.org/scripttemplates/otSDKStub.js",
				],
				dom: { ".DocSearch-Button, .DocSearch|": true },
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adobe Fonts",
		"Algolia",
		"Algolia DocSearch",
		"Datadog RUM 6.21.0",
		"Lit 1.1.2",
		"OneTrust",
		"Prebid.js 11.22.0",
		"Vercel Analytics",
	]);
});

test("search engines, from their cloud, their clients and their scripts", () => {
	const cases = [
		{
			name: "Orama",
			page: {
				resources: [
					"https://collections.orama.com/v1/collections/a283/search?api-key=x",
				],
			},
		},
		{
			name: "Orama",
			page: { dom: { "orama-search-box, orama-chat-box|": true } },
		},
		{
			name: "Orama",
			page: {
				script: scripts(
					'const DEFAULT_READER_URL="https://collections.orama.com";',
				),
			},
		},
		{
			name: "Orama",
			page: {
				script: scripts(
					"MISSING_STEMMER:`As of version 1.0.0 @orama/orama does not ship non English stemmers by default.`",
				),
			},
		},
		{
			name: "Meilisearch",
			page: {
				resources: [
					"https://ms-909f535664f8-173.lon.meilisearch.io/multi-search",
				],
			},
		},
		{
			name: "Meilisearch",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/meilisearch/dist/index.min.js",
				],
			},
		},
		{
			name: "Meilisearch",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@meilisearch/instant-meilisearch@0.31.5/dist/index.js",
				],
			},
		},
		{
			name: "Meilisearch",
			page: { script: scripts('function m(t,e){let s="X-Meilisearch-Client"') },
		},
		{
			name: "Typesense",
			page: {
				resources: [
					"https://01brzocp328nd4xvp.a1.typesense.net/multi_search?x-typesense-api-key=abc",
				],
			},
		},
		{
			name: "Typesense",
			page: {
				resources: [
					"https://search.example.com/multi_search?x-typesense-api-key=abc",
				],
			},
		},
		{
			name: "Typesense",
			page: { script: scripts('(e["X-TYPESENSE-API-KEY"]=this.apiKey)') },
		},
	];
	for (const { name: expected, page: overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(found.includes(expected), `${expected} in ${found.join(", ")}`);
	}

	// a link, their own analytics and an image say nothing of the search
	const quiet = names(
		detect(
			page({
				resources: [
					"https://t.meilisearch.com/array/phc_x/config.js",
					"https://website-assets.oramasearch.com/orama-when-dark.svg",
				],
				html: '<a href="https://typesense.org">Typesense</a> <a href="https://orama.com">Orama</a>',
			}),
			technologies,
		),
	);
	for (const name of ["Orama", "Meilisearch", "Typesense"]) {
		assert.ok(!quiet.includes(name), `${name} not in ${quiet.join(", ")}`);
	}
});

test("Typesense's copy of DocSearch is not Algolia's", () => {
	const found = names(
		detect(
			page({
				dom: { ".DocSearch-Button, .DocSearch|": true },
				css: ":root{--docsearch-primary-color:#1035bc}",
				script: scripts('(e["X-TYPESENSE-API-KEY"]=this.apiKey)'),
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Typesense"));
	assert.ok(!found.includes("Algolia DocSearch"));
	assert.ok(!found.includes("Algolia"));
});

test("site search, maps, image hosts and fonts", () => {
	finds([
		{
			name: "Doofinder",
			page: {
				resources: ["https://cdn.doofinder.com/apps/loader/2.x/loader.min.js"],
			},
		},
		{
			name: "Doofinder",
			page: {
				resources: [
					"https://eu1-config.doofinder.com/2.x/a4a57299-a4e2-4038-8f7a-a7e35c560ad4.js",
				],
			},
		},
		{ name: "Doofinder", page: { js: { doofinderApp: true } } },
		{
			name: "Coveo",
			page: {
				resources: [
					"https://static.cloud.coveo.com/atomic/v2/themes/coveo.css",
				],
			},
		},
		{ name: "Mapbox", page: { dom: { ".mapboxgl-map|": true } } },
		{
			name: "Mapbox",
			page: {
				resources: [
					"https://api.mapbox.com/styles/v1/mapbox/standard?sdk=js-3.23.0",
				],
			},
		},
		{ name: "OpenLayers", page: { dom: { ".ol-viewport|": true } } },
		{
			name: "imgix",
			page: {
				resources: [
					"https://glossier-prod.imgix.net/files/fragrance-duo-01.png?auto=compress,format&cs=srgb&w=360",
				],
			},
		},
		{
			name: "Cloudinary",
			page: {
				resources: [
					"https://res.cloudinary.com/cloudinary-marketing/images/w_96,h_97,c_scale/f_auto,q_auto/v1758572742/icon.png",
				],
			},
		},
		{
			name: "Cloudinary",
			page: {
				resources: [
					"https://cloudinary-marketing-res.cloudinary.com/image/upload/v1780956720/mattel-logo-homepage-slider.svg",
				],
			},
		},
		{
			name: "Bunny Fonts",
			page: {
				resources: [
					"https://fonts.bunny.net/css?family=Rubik:400,700|Courier+Prime",
				],
			},
		},
	]);
});

test("shop search, reviews and chat, from the scripts they load", () => {
	finds([
		{
			name: "Klevu",
			page: { resources: ["https://js.klevu.com/core/v2/klevu.js"] },
		},
		{
			name: "Searchanise",
			page: {
				resources: [
					"https://searchanise-ef84.kxcdn.com/widgets/shopify/init.js?a=4C5v9X2D6x&shop=ad-jewelers.myshopify.com",
				],
			},
		},
		{
			name: "Boost Commerce",
			page: {
				resources: [
					"https://cdn.boostcommerce.io/widget-integration/1.74.0/bc-widget-integration.js",
				],
			},
		},
		{
			name: "Boost Commerce",
			page: {
				resources: [
					"https://services.mybcapps.com/bc-sf-filter/search/products?shop=bulbheadstore2.myshopify.com",
				],
			},
		},
		{
			name: "Bazaarvoice",
			page: {
				resources: [
					"https://apps.bazaarvoice.com/deployments/maurices/sfcc_site/production/en_US/bv.js",
				],
			},
		},
		{
			name: "Bazaarvoice",
			page: {
				resources: [
					"https://cdn.shopify.com/proxy/a9ad6b821f009761f140758b00d6a40784495ea7c0702239644ff542622779be/apps.bazaarvoice.com/deployments/orgain/main_site/production/en_US/bv.js",
				],
			},
		},
		{
			name: "PowerReviews",
			version: "4.1",
			page: { resources: ["https://ui.powerreviews.com/stable/4.1/ui.js"] },
		},
		{
			name: "LivePerson",
			page: {
				resources: ["https://lptag.liveperson.net/tag/tag.js?site=41916303"],
			},
		},
		{ name: "LivePerson", page: { js: { "lpTag.site": "41916303" } } },
		{
			name: "Genesys Cloud",
			page: {
				resources: [
					"https://apps.usw2.pure.cloud/genesys-bootstrap/genesys.min.js",
				],
			},
		},
	]);
});

// tailwindcss.com draws a search button of its own and opens DocSearch's
// modal from its code, so the page at rest has no DocSearch element
test("Algolia DocSearch from its search button's code", () => {
	const found = (text) =>
		names(detect(page({ script: scripts(text) }), technologies));
	assert.ok(
		found(
			'r.default.createElement("kbd",{className:a?"DocSearch-Button-Key DocSearch-Button-Key--pressed":"DocSearch-Button-Key"},n)',
		).includes("Algolia DocSearch"),
	);
	// a site's own button that borrows the class name is not DocSearch
	assert.ok(
		!found('h("kbd",{className:"DocSearch-Button-Key"})').includes(
			"Algolia DocSearch",
		),
	);
});

// a third batch from the same count of outside hosts
test("Queryly, from their scripts and calls", () => {
	finds([
		{
			name: "Queryly",
			page: { resources: ["https://www.queryly.com/js/queryly.v4.min.js"] },
		},
	]);
});

test("Queryly is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.queryly.com/images/whitecloseicon.png"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Queryly"), found.join(", "));
});
