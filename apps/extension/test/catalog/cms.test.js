import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("a /content/dam/ path alone does not claim AEM", () => {
	const html = '<img src="/content/dam/photo.jpg">';
	assert.deepEqual(names(detect(page({ html }), technologies)), []);
});

test("platforms and frameworks, from what each writes into its pages", () => {
	/** @type {[string, object][]} */
	const cases = [
		[
			"Wix",
			{
				meta: { generator: "Wix.com Website Builder" },
				jsPrefix: ["webpackJsonp__wix_thunderbolt"],
			},
		],
		["Wix", { headers: { "x-wix-request-id": "1795811754.00186" } }],
		[
			"Squarespace",
			{ html: "<head><!-- This is Squarespace. --><!-- www -->" },
		],
		["Squarespace", { js: { "Static.SQUARESPACE_CONTEXT": true } }],
		[
			"Drupal 10",
			{ meta: { generator: "Drupal 10 (https://www.drupal.org)" } },
		],
		[
			"Drupal 11",
			{ headers: { "x-generator": "Drupal 11 (https://www.drupal.org)" } },
		],
		["Drupal", { js: { drupalSettings: true, "Drupal.behaviors": true } }],
		[
			"Joomla",
			{ meta: { generator: "Joomla! - Open Source Content Management" } },
		],
		["Joomla", { dom: { "script.joomla-script-options|": true } }],
		["Ruby on Rails", { meta: { "csrf-param": "authenticity_token" } }],
		[
			"Ruby on Rails",
			{
				resources: [
					"https://example.com/rails/active_storage/blobs/redirect/eyJf/a.png",
				],
			},
		],
		["Express", { headers: { "x-powered-by": "Express" } }],
		[
			"AMP 2608201643000",
			{
				dom: {
					"html[amp], html[⚡]|": true,
					"html[amp-version]|amp-version": "2608201643000",
				},
			},
		],
		["AMP", { resources: ["https://cdn.ampproject.org/v0.js"] }],
		["AngularJS 1.8.3", { js: { "angular.version.full": "1.8.3" } }],
		[
			"AngularJS",
			{
				dom: { "[ng-app], [data-ng-app]|": true },
				classes: ["ng-scope", "ng-binding"],
			},
		],
		[
			"Stimulus 3.2.1",
			{
				script: scripts(
					"/*\nStimulus 3.2.1\nCopyright © 2023 Basecamp, LLC\n */",
				),
			},
		],
		["Stimulus", { js: { "Stimulus.router": true } }],
		["Stimulus", { dom: { "[data-action*='->'][data-action*='#']|": true } }],
		["Next.js App Router", { js: { __next_f: true } }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("MediaWiki reads its version from the generator", () => {
	const meta = { generator: "MediaWiki 1.46.0-wmf.3" };
	assert.deepEqual(names(detect(page({ meta }), technologies)), [
		"MediaWiki 1.46.0",
	]);
});

test("Ghost reads its version from the generator", () => {
	const found = names(
		detect(
			page({
				meta: { generator: "Ghost 6.76" },
				resources: [
					"https://cdn.jsdelivr.net/ghost/portal@~2.72/umd/portal.min.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["Ghost 6.76", "jsDelivr"]);
});

test("headless CMSs, from the hosts they serve a site's files from", () => {
	finds([
		{
			name: "Contentful",
			page: {
				resources: [
					"https://images.ctfassets.net/spoqsaf9291f/4KBpzIRuWO9Bkoho07RwHW/7e608b80b697431b92ffb144e545cf3c/Ramp.svg",
				],
			},
		},
		{
			name: "Contentful",
			page: {
				resources: [
					"https://videos.ctfassets.net/vh7r69kgcki3/5EsdYH9l0ooKN200kbmqXM/e52a71759ae170e513ac7ebb9509c4c0/BF26_Web_Desktop-Mobile_656x306.mp4",
				],
			},
		},
		{
			name: "Prismic",
			page: {
				resources: [
					"https://images.prismic.io/tedconf/gBRUrERWYSmL4N1f_CopyofTEDMembership_EOY_Banners-Spotlight_01.png?auto=format&fit=max&w=640&q=80",
				],
			},
		},
		{
			name: "Prismic",
			page: {
				resources: [
					"https://static.cdn.prismic.io/prismic.js?repo=tedconf&v=5",
				],
			},
		},
		{
			name: "Storyblok",
			page: {
				resources: [
					"https://a.storyblok.com/f/88751/879x1000/d164affb06/image-1.png/m/330x375/",
				],
			},
		},
		{
			name: "Builder.io",
			page: {
				resources: [
					"https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F3213fa1d40e442f2a5664ea8cf32b1ac?format=webp&width=720",
				],
			},
		},
		{
			name: "Strapi",
			page: {
				resources: [
					"https://automatic-life-0194aa0342.media.strapiapp.com/contentmanager_b606ef1912.mp4",
				],
			},
		},
		{
			name: "Directus",
			page: {
				resources: [
					"https://marketing.directus.app/assets/84732eaa-2917-4aea-a105-73c5b11939dc",
				],
			},
		},
		{
			name: "DatoCMS",
			page: {
				resources: [
					"https://www.datocms-assets.com/205/1755592435-overnice.png?fit=clamp&h=150&w=350",
				],
			},
		},
		{
			name: "Contentstack",
			page: {
				resources: [
					"https://eu-images.contentstack.com/v3/assets/bltbf870239bc7d9f91/blta69df07df1dbe0af/6b095ade96c6ca751a4f5e99/20261113_Black-Weekend-Sale_onsite_buehne-desktop.png",
				],
			},
		},
		{
			name: "Hygraph",
			page: {
				resources: [
					"https://eu-central-1-shared-euc1-02.graphassets.com/AvHQ3RDvFSousA8iwElOKz/9LbOVOtYTyeeLELmLCc9",
				],
			},
		},
	]);
});

test("a CMS's image behind Next.js's image proxy is still that CMS", () => {
	finds([
		{
			name: "Contentstack",
			page: {
				resources: [
					"https://www.weinfreunde.de/_next/image/?url=https%3A%2F%2Feu-images.contentstack.com%2Fv3%2Fassets%2Fbltbf870239bc7d9f91%2Fblt89e5b3cfb1147105%2F6a61dd0f6948c72b907b16b6%2Fweinfreunde.png&w=1920&q=75",
				],
			},
		},
		{
			name: "Contentful",
			page: {
				resources: [
					"https://example.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fspoqsaf9291f%2F6gu2Rybt4VdhS2GEEA99PO%2Fda29ed051a3b0821f5dac4868dcb4403%2Flogo.svg&w=256&q=75",
				],
			},
		},
	]);
});

test("a CMS's name in a link or a file name is not that CMS", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://www.contentful.com/developers/docs/",
					"https://prismic.io/docs",
					"https://www.storyblok.com/docs",
					"https://example.com/images/strapiapp.com-logo.png",
					"https://directus.io/docs/assets",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Contentful",
		"Prismic",
		"Storyblok",
		"Strapi",
		"Directus",
	]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("EmDash from its media route, and Strapi from its cloud API in a site's code", () => {
	finds([
		{
			name: "EmDash",
			page: {
				resources: [
					"https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH",
					"https://blog.cloudflare.com/_emdash/api/media/file/01KXJHDG7CJT3B3133XAY31N",
				],
			},
		},
		{
			name: "Strapi",
			page: {
				script: scripts(
					'fetch("https://better-animal-d658c56969.strapiapp.com/api/upload",{method:"POST"})',
				),
			},
		},
	]);
	// a post that links to either is neither
	const found = names(
		detect(
			page({
				resources: ["https://example.com/blog/emdash-vs-wordpress"],
				script: scripts('const docs="https://docs.strapi.io/cms/api/rest"'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("EmDash"));
	assert.ok(!found.includes("Strapi"));
});

test("EmDash from the variable its image captions are styled from", () => {
	finds([
		{
			name: "EmDash",
			page: {
				css: ".emdash-image[data-astro-cid-lw3pooj5] figcaption[data-astro-cid-lw3pooj5]{color:var(--emdash-caption-color,var(--color-muted,#666))}",
			},
		},
	]);
	// a site's own class for an em dash is not the CMS
	const found = names(
		detect(page({ css: ".emdash{margin:0 .1em}.emdash-code{}" }), technologies),
	);
	assert.ok(!found.includes("EmDash"));
});

test("Craft CMS, Statamic, Umbraco, Silverstripe and Payload, from what each sends or serves", () => {
	finds([
		// arabicacoffee.hk, kappaalphatheta.org and barefootcontessa.com
		{
			name: "Craft CMS",
			page: { headers: { "x-powered-by": "Craft Commerce,Craft CMS" } },
		},
		// craftcms.com, from a plugin's folder
		{
			name: "Craft CMS",
			page: {
				resources: [
					"https://craftcms.com/cpresources/plugins-onecookieconsent-src-assetbundles-dist-scripts/cookieconsent.js?v=1796159823",
				],
			},
		},
		// mckinnonharris.com and kappaalphatheta.org
		{
			name: "Craft CMS",
			page: {
				resources: [
					"https://www.mckinnonharris.com/cpresources/90af9c3a/js/blitzInjectScript.js?v=1794861577",
				],
			},
		},
		// statamic.com and sidora.ch
		{
			name: "Statamic",
			page: { headers: { "x-powered-by": "PHP/8.3.37, Statamic, PleskLin" } },
		},
		// avs.org
		{
			name: "Umbraco",
			page: {
				resources: [
					"https://www.avs.org/App_Plugins/UmbracoForms/assets/aspnet-client-validation/dist/aspnet-validation.min.js?v=17.7.1",
				],
			},
		},
		// railpen.com, bewiraw.com and beva.org.uk
		{
			name: "Umbraco",
			page: {
				resources: [
					"https://www.railpen.com/media/0f8dt26h/people-walking-platform-1.jpg?width=604&height=377&v=1dc701bea34d0b0&upscale=false&format=webp",
				],
			},
		},
		// umbraco.com
		{
			name: "Umbraco",
			page: {
				resources: ["https://umbraco.com/umbraco/engage/pagedata/ping/"],
			},
		},
		// op.ac.nz
		{
			name: "Silverstripe",
			version: "6.2",
			page: { meta: { generator: "Silverstripe CMS 6.2" } },
		},
		// silverstripe.org, silverstripe.com and op.ac.nz
		{
			name: "Silverstripe",
			page: {
				resources: [
					"https://www.silverstripe.org/_resources/themes/ssv3/js/build.min.js?m=1795471723",
				],
			},
		},
		// payloadcms.com and surveillancewatch.io
		{
			name: "Payload",
			page: { headers: { "x-powered-by": "Next.js, Payload" } },
		},
		// hopenetwork.org
		{
			name: "Payload",
			page: {
				resources: [
					"https://cms.hopenetwork.org/api/media/file/HIS_Circle_Diagram_Animation.mp4",
				],
			},
		},
	]);
});

test("look-alikes of Craft CMS, Umbraco, Silverstripe and Payload claim none of them", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	const none = ["Craft CMS", "Statamic", "Umbraco", "Silverstripe", "Payload"];
	const claims = (overrides) =>
		found(overrides).filter((name) => none.includes(name));
	// a page that only writes about them
	assert.deepEqual(
		claims({
			html: "<p>We build with Craft CMS, Statamic, Umbraco, Silverstripe and Payload.</p>",
		}),
		[],
	);
	// a media folder with no cache key, or a short one, as many sites have
	assert.deepEqual(
		claims({
			resources: [
				"https://example.com/media/a1b2c3d4/photo.jpg",
				"https://example.com/media/a1b2c3d4/photo.jpg?v=3",
				"https://example.com/media/photos/team.jpg?v=1dc701bea34d0b0",
			],
		}),
		[],
	);
	// a _resources folder of another app, with no Silverstripe timestamp
	assert.deepEqual(
		claims({ resources: ["https://example.com/_resources/dist/app.css"] }),
		[],
	);
	// a cpresources path with no hashed folder, and an API for other media
	assert.deepEqual(
		claims({
			resources: [
				"https://example.com/blog/cpresources/intro",
				"https://example.com/api/media/123",
			],
		}),
		[],
	);
	assert.deepEqual(claims({ headers: { "x-powered-by": "Next.js" } }), []);
});

test("ButterCMS and Flotiq, from the addresses they serve a site's media from", () => {
	finds([
		// buttercms.com and key.me
		{
			name: "ButterCMS",
			page: { resources: ["https://cdn.buttercms.com/gegshMvTuWIkaHesISJm"] },
		},
		// flotiq.com, griersontrust.org and codewave.eu
		{
			name: "Flotiq",
			page: {
				resources: [
					"https://api.flotiq.com/image/0x0/_media-86dd1dec-ae01-4a05-87d3-da1707853477.png",
				],
			},
		},
	]);
});

test("ButterCMS's and Flotiq's own scripts and API are not a site's media", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.buttercms.com/buttercms.min.js",
					"https://api.flotiq.com/api/v1/content/blogpost",
				],
				html: "<p>We moved from ButterCMS to Flotiq.</p>",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("ButterCMS"));
	assert.ok(!found.includes("Flotiq"));
});

test("WordPress Multisite, from a site's numbered uploads", () => {
	finds([
		{
			name: "WordPress Multisite",
			page: {
				resources: [
					"https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/image.webp?w=128",
				],
			},
		},
	]);
});

test("one WordPress site's uploads are not WordPress Multisite", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/uploads/2026/12/image.webp",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("WordPress"), found.join(", "));
	assert.ok(!found.includes("WordPress Multisite"), found.join(", "));
});
