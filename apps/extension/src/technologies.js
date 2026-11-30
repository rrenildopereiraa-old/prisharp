// Every technology Prisharp knows, as data. Nothing here runs: the collector
// reads the page, then `detect` scores each entry's signals against it.
//
// A signal is one piece of evidence. Its kind is the key it carries:
//
//   js        a global path exists:            { js: "next.version", version: true }
//             (`value` is a regex its value must match)
//   jsPrefix  a global name starts with this:  { jsPrefix: "webpackChunk" }
//   dom       a selector matches:              { dom: "[ng-version]", attr: "ng-version" }
//             (`attr` or `prop` reads the version off the element)
//   domKey    an element carries an expando:   { domKey: "__reactFiber$" }
//             (`exact` matches the whole key, not its start)
//   attrPrefix an attribute name starts with:  { attrPrefix: "data-base-ui-" }
//   resource  a script, stylesheet or loaded URL matches
//   html      the rendered document matches
//   script    the source of any script the page loaded matches
//   css       the page's stylesheets match
//   meta      [name, regex] against a <meta name> or <meta property>
//   header    [name, regex] against a response header of the page
//   classes   at least `min` of these class names are in the DOM
//   url       the page URL matches
//   file      on a dev server, a file at the root whose content matches:
//             { file: "/yumma.config.mjs", content: /yummacss/ }
//   found     these technologies were all found too
//
// A pattern too dense to read as evidence can carry a `label`, which the
// popup shows in its place.
//
// A technology that is an npm package names it in `npm`, for "Copy the
// list" to copy. Services, hosts and CDNs have none.
//
// A regex with a capture group reads the version from it, and a `version`
// string is the version any match of that signal means. Each signal weighs
// 100 unless it says otherwise: a technology shows at 100, so a weak signal
// (50) needs a second one. `implies` adds what a technology is built on;
// `requires` drops it unless those were found too; `unless` lists signals
// that rule it out.

// The order the popup lists them in: what the site is built on first, then
// how it looks, where it runs, and what it plugs in.
export const categories = [
	"App framework",
	"Site generator",
	"Server framework",
	"Website builder",
	"CMS",
	"E-commerce",
	"WordPress plugin",
	"AI builder",
	"UI framework",
	"JS library",
	"UI widget",
	"Code editor",
	"Component library",
	"CSS framework",
	"CSS-in-JS",
	"Icon set",
	"Font service",
	"Build tool",
	"Hosting platform",
	"CDN",
	"Web server",
	"Backend",
	"Authentication",
	"Payments",
	"Analytics",
	"A/B testing",
	"Monitoring",
	"Ads & tags",
	"Paywall",
	"Search engine",
	"Video player",
	"Maps",
	"Bot protection",
	"Cookie consent",
	"Customer support",
	"Comments",
	"Product tours",
	"Forms & scheduling",
	"Hiring",
	"Reviews",
	"Email & push",
	"Translation",
	"Accessibility",
];

export const technologies = [
	// App framework
	{
		id: "nextjs",
		name: "Next.js",
		website: "https://nextjs.org",
		npm: "next",
		category: "App framework",
		implies: ["react"],
		signals: [
			{ js: "next.version", version: true },
			{ js: "__NEXT_DATA__" },
			{ js: "__next_f" },
			{ resource: /\/_next\/static\// },
			{ header: ["x-powered-by", /next\.js/i] },
		],
	},
	{
		id: "nextjs-app-router",
		name: "Next.js App Router",
		website: "https://nextjs.org/docs/app",
		category: "App framework",
		icon: "nextjs",
		implies: ["nextjs"],
		// the queue its server components stream into, which only the App
		// Router writes: a Pages Router page carries __NEXT_DATA__ instead
		signals: [{ js: "__next_f" }],
	},
	{
		id: "tanstack-start",
		name: "TanStack Start",
		website: "https://tanstack.com/start",
		npm: "@tanstack/react-start",
		category: "App framework",
		icon: "tanstack",
		implies: ["tanstack-router"],
		signals: [{ js: "__TSR_ROUTER__" }, { js: "$_TSR" }],
	},
	{
		id: "react-router",
		name: "React Router",
		website: "https://reactrouter.com",
		npm: "react-router",
		category: "App framework",
		implies: ["react"],
		signals: [
			{ js: "__reactRouterContext" },
			{ js: "__reactRouterManifest" },
			{ js: "__reactRouterVersion", version: true },
		],
	},
	{
		id: "remix",
		name: "Remix",
		website: "https://remix.run",
		npm: "@remix-run/react",
		category: "App framework",
		implies: ["react"],
		signals: [{ js: "__remixContext" }, { js: "__remixManifest" }],
	},
	{
		id: "gatsby",
		name: "Gatsby",
		website: "https://www.gatsbyjs.com",
		npm: "gatsby",
		category: "App framework",
		implies: ["react"],
		signals: [
			{ dom: "#___gatsby" },
			{ meta: ["generator", /^Gatsby ([\d.]+)/i] },
		],
	},
	{
		id: "nuxt",
		name: "Nuxt",
		website: "https://nuxt.com",
		npm: "nuxt",
		category: "App framework",
		implies: ["vue"],
		signals: [
			{ js: "__NUXT__" },
			{ dom: "#__NUXT_DATA__" },
			{ dom: "#__nuxt" },
			{ resource: /\/_nuxt\// },
		],
	},
	{
		id: "sveltekit",
		name: "SvelteKit",
		website: "https://svelte.dev/docs/kit",
		npm: "@sveltejs/kit",
		category: "App framework",
		icon: "svelte",
		implies: ["svelte", "vite"],
		signals: [
			{ jsPrefix: "__sveltekit_" },
			{ resource: /\/_app\/immutable\// },
			{ dom: "[data-sveltekit-preload-data], [data-sveltekit-preload-code]" },
		],
	},
	{
		id: "astro",
		name: "Astro",
		website: "https://astro.build",
		npm: "astro",
		category: "App framework",
		implies: ["vite"],
		signals: [
			{ meta: ["generator", /^Astro v?([\d.]+)/i] },
			{ dom: "astro-island, astro-slot" },
			{ resource: /\/_astro\// },
		],
	},
	{
		id: "qwik",
		name: "Qwik",
		website: "https://qwik.dev",
		npm: "@builder.io/qwik",
		category: "App framework",
		signals: [{ dom: "[q\\:container]", attr: "q:version" }],
	},
	{
		id: "amp",
		name: "AMP",
		website: "https://amp.dev",
		category: "App framework",
		signals: [
			// the attribute every AMP page must carry, as a word or a bolt
			{ dom: "html[amp], html[\u26a1]" },
			// the release, which the runtime writes onto the page
			{ dom: "html[amp-version]", attr: "amp-version" },
			// the runtime itself; its components also load on pages that
			// aren't AMP, so only v0.js counts
			{ resource: /\/\/cdn\.ampproject\.org\/(?:lts\/)?v0\.m?js/ },
		],
	},
	{
		id: "blazor",
		name: "Blazor",
		website: "https://dotnet.microsoft.com/apps/aspnet/web-apps/blazor",
		category: "App framework",
		signals: [
			{ resource: /\/_framework\/blazor\.(?:web|webassembly|server)\.js/ },
			{ js: "Blazor" },
		],
	},
	{
		id: "inertia",
		name: "Inertia.js",
		website: "https://inertiajs.com",
		category: "App framework",
		signals: [
			// the page data Inertia renders into: on the root element before 3.0,
			// in a JSON script tag since
			{
				dom: "[data-page*='component'][data-page*='props'], script[data-page][type='application/json']",
			},
		],
	},
	{
		id: "meteor",
		name: "Meteor",
		website: "https://www.meteor.com",
		category: "App framework",
		signals: [{ js: "__meteor_runtime_config__" }],
	},
	{
		id: "hydrogen",
		name: "Hydrogen",
		website: "https://hydrogen.shop",
		npm: "@shopify/hydrogen",
		category: "App framework",
		implies: ["shopify", "react"],
		signals: [{ header: ["powered-by", /Hydrogen/i] }],
	},
	{
		id: "elm",
		name: "Elm",
		website: "https://elm-lang.org",
		category: "App framework",
		signals: [
			// the key its virtual DOM sets on elements with events, which stays
			// after an Elm app replaces the page it was inlined in
			{ domKey: "elm_event_node_ref" },
			// the hint link its compiled code builds errors from, even
			// optimized: "…/hints/" + n + ".md". The link alone is only a
			// mention, as on a page that lists Elm's evidence.
			{
				script: /github\.com\/elm\/core\/blob\/1\.0\.0\/hints\/["'`]\s*\+/,
				label: "github.com/elm/core/blob/1.0.0/hints",
			},
			{
				html: /github\.com\/elm\/core\/blob\/1\.0\.0\/hints\/["'`]\s*\+/,
				label: "github.com/elm/core/blob/1.0.0/hints",
			},
			{ js: "Elm", weight: 50 },
		],
	},
	{
		id: "flutter",
		name: "Flutter",
		website: "https://flutter.dev",
		category: "App framework",
		signals: [
			// the loader its bootstrap script sets up, and the element it draws
			// the app in
			{ js: "_flutter.buildConfig" },
			{ dom: "flutter-view, flt-glass-pane" },
		],
	},
	{
		id: "fresh",
		name: "Fresh",
		website: "https://fresh.deno.dev",
		category: "App framework",
		implies: ["preact"],
		signals: [
			// the cache key Fresh adds to the address of each static file
			{ resource: /[?&]__frsh_c=/ },
			// the keys of its islands, and the state Fresh 1 sends with them
			{ dom: "[data-frsh-key], script#__FRSH_STATE" },
		],
	},
	// Site generator
	{
		id: "starlight",
		name: "Starlight",
		website: "https://starlight.astro.build",
		npm: "@astrojs/starlight",
		category: "Site generator",
		icon: "astro",
		implies: ["astro"],
		signals: [{ meta: ["generator", /^Starlight v?([\d.]+)/i] }],
	},
	{
		id: "vitepress",
		name: "VitePress",
		website: "https://vitepress.dev",
		npm: "vitepress",
		category: "Site generator",
		icon: "vite",
		implies: ["vue", "vite"],
		signals: [
			{ meta: ["generator", /^VitePress v?([\d.]+)/i] },
			{ js: "__VP_HASH_MAP__" },
		],
	},
	{
		id: "vuepress",
		name: "VuePress",
		website: "https://vuepress.vuejs.org",
		npm: "vuepress",
		category: "Site generator",
		icon: "vue",
		implies: ["vue"],
		signals: [{ meta: ["generator", /^VuePress ([\w.-]+)/i] }],
	},
	{
		id: "rspress",
		name: "Rspress",
		website: "https://rspress.rs",
		npm: "rspress",
		category: "Site generator",
		implies: ["react"],
		signals: [{ meta: ["generator", /^Rspress v?([\w.-]+)/i] }],
	},
	{
		id: "nextra",
		name: "Nextra",
		website: "https://nextra.site",
		npm: "nextra",
		category: "Site generator",
		implies: ["nextjs"],
		signals: [{ css: /--nextra-(?:navbar-height|primary-hue|bg)/ }],
	},
	{
		id: "fumadocs",
		name: "Fumadocs",
		website: "https://www.fumadocs.dev",
		npm: "fumadocs-ui",
		category: "Site generator",
		implies: ["react"],
		// the theme variables its UI writes: its colors since version 15,
		// and the layout sizes every version sets
		signals: [
			{
				css: /--color-fd-(?:background|primary|muted-foreground)|--fd-(?:nav-height|layout-width|sidebar-width)/,
			},
		],
	},
	{
		id: "docusaurus",
		name: "Docusaurus",
		website: "https://docusaurus.io",
		npm: "@docusaurus/core",
		category: "Site generator",
		implies: ["react"],
		signals: [{ meta: ["generator", /^Docusaurus v?([\d.]+)/i] }],
	},
	{
		id: "hugo",
		name: "Hugo",
		website: "https://gohugo.io",
		category: "Site generator",
		signals: [{ meta: ["generator", /^Hugo ([\d.]+)/i] }],
	},
	{
		id: "eleventy",
		name: "Eleventy",
		website: "https://www.11ty.dev",
		npm: "@11ty/eleventy",
		category: "Site generator",
		// Eleventy 4 writes "Eleventy (Build Awesome) v4.0.0", for its new name
		signals: [
			{
				meta: [
					"generator",
					/^(?:Eleventy|Build Awesome)(?: \([^)]*\))? v?([\d.]+)/i,
				],
			},
		],
	},
	{
		id: "jekyll",
		name: "Jekyll",
		website: "https://jekyllrb.com",
		category: "Site generator",
		// the tag jekyll-seo-tag writes, which GitHub Pages turns on
		signals: [{ meta: ["generator", /^Jekyll v?([\d.]+)/i] }],
	},
	{
		id: "hexo",
		name: "Hexo",
		website: "https://hexo.io",
		npm: "hexo",
		category: "Site generator",
		signals: [{ meta: ["generator", /^Hexo ([\d.]+)/i] }],
	},
	{
		id: "mkdocs",
		name: "MkDocs",
		website: "https://www.mkdocs.org",
		category: "Site generator",
		signals: [{ meta: ["generator", /^mkdocs-([\d.]+)/] }],
	},
	{
		id: "mkdocs-material",
		name: "Material for MkDocs",
		website: "https://squidfunk.github.io/mkdocs-material/",
		category: "Site generator",
		icon: "materialformkdocs",
		implies: ["mkdocs"],
		signals: [{ meta: ["generator", /mkdocs-material-([\d.]+)/] }],
	},
	{
		id: "sphinx",
		name: "Sphinx",
		website: "https://www.sphinx-doc.org",
		category: "Site generator",
		// the scripts every page it builds loads from its _static folder
		signals: [
			{ resource: /\/_static\/(?:documentation_options|sphinx_highlight)\.js/ },
		],
	},
	{
		id: "docsify",
		name: "Docsify",
		website: "https://docsify.js.org",
		npm: "docsify",
		category: "Site generator",
		signals: [
			{ js: "Docsify.version", version: true },
			// the settings a page gives it before it loads
			{ js: "$docsify" },
		],
	},
	// Server framework
	{
		id: "aspnet",
		name: "ASP.NET",
		website: "https://dotnet.microsoft.com/apps/aspnet",
		category: "Server framework",
		icon: "dotnet",
		signals: [
			{ header: ["x-aspnet-version", /([\d.]+)/] },
			{ header: ["x-aspnetmvc-version", /([\d.]+)/] },
			{ dom: "input[name='__VIEWSTATE']" },
			// IIS sends this for any page it serves, ASP.NET or not
			{ header: ["x-powered-by", /asp\.net/i], weight: 50 },
		],
	},
	{
		id: "rails",
		name: "Ruby on Rails",
		website: "https://rubyonrails.org",
		category: "Server framework",
		signals: [
			// the name Rails gives its CSRF token, in the tag csrf_meta_tags
			// writes; Laravel and Phoenix write only the token
			{ meta: ["csrf-param", /^authenticity_token$/] },
			// where Active Storage serves uploaded files from
			{ resource: /\/rails\/active_storage\// },
			// what rails-ujs sets once it starts
			{ js: "_rails_loaded" },
		],
	},
	{
		id: "express",
		name: "Express",
		website: "https://expressjs.com",
		npm: "express",
		category: "Server framework",
		// the header Express adds to every response unless it is turned off
		signals: [{ header: ["x-powered-by", /^Express$/] }],
	},
	{
		id: "laravel",
		name: "Laravel",
		website: "https://laravel.com",
		category: "Server framework",
		signals: [],
	},
	{
		id: "livewire",
		name: "Livewire",
		website: "https://livewire.laravel.com",
		category: "Server framework",
		implies: ["laravel"],
		signals: [{ js: "Livewire" }, { attrPrefix: "wire:", weight: 50 }],
	},
	{
		id: "phoenix",
		name: "Phoenix",
		website: "https://www.phoenixframework.org",
		category: "Server framework",
		icon: "phoenixframework",
		signals: [],
	},
	{
		id: "phoenix-liveview",
		name: "Phoenix LiveView",
		website: "https://github.com/phoenixframework/phoenix_live_view",
		category: "Server framework",
		icon: "phoenixframework",
		implies: ["phoenix"],
		signals: [
			{ dom: "[data-phx-main], [data-phx-session]" },
			{ js: "liveSocket", weight: 50 },
		],
	},
	// Website builder
	{
		id: "framer",
		name: "Framer",
		website: "https://www.framer.com",
		category: "Website builder",
		signals: [
			{ meta: ["generator", /^Framer\b/i] },
			{ dom: "#__framer-badge-container" },
			{ resource: /framerusercontent\.com/ },
		],
	},
	{
		id: "figma",
		name: "Figma Sites",
		website: "https://www.figma.com/sites",
		category: "Website builder",
		signals: [{ url: /\.figma\.site\// }, { resource: /\.figma\.site\// }],
	},
	{
		id: "webflow",
		name: "Webflow",
		website: "https://webflow.com",
		category: "Website builder",
		signals: [
			{ dom: "html[data-wf-site]" },
			{ meta: ["generator", /^Webflow\b/i] },
		],
	},
	{
		id: "wix",
		name: "Wix",
		website: "https://www.wix.com",
		category: "Website builder",
		signals: [
			{ meta: ["generator", /^Wix\.com Website Builder/] },
			// the bundles of Thunderbolt, the renderer every Wix site runs on
			{ jsPrefix: "webpackJsonp__wix_thunderbolt" },
			{ header: ["x-wix-request-id", /./] },
			// Wix's own file host, which a widget it sells can load elsewhere
			{ resource: /\/\/static\.parastorage\.com\//, weight: 50 },
		],
	},
	{
		id: "squarespace",
		name: "Squarespace",
		website: "https://www.squarespace.com",
		category: "Website builder",
		signals: [
			{ js: "Static.SQUARESPACE_CONTEXT" },
			// followed by the site's own name, so a page quoting the line
			// isn't taken for one
			{
				html: /<!-- This is Squarespace\. -->\s*<!-- [\w.-]+ -->/,
				label: "<!-- This is Squarespace. -->",
			},
			// its image host, which any site can link to
			{ resource: /\/\/static1\.squarespace\.com\//, weight: 50 },
		],
	},
	{
		id: "outsystems",
		name: "OutSystems",
		website: "https://www.outsystems.com",
		category: "Website builder",
		signals: [
			// its runtime scripts, served from each app's own /scripts/
			{
				resource:
					/\/scripts\/OutSystems(?:ReactView|ReactWidgets|UI|ManifestLoader)?\.js/,
			},
			{ js: "OutSystemsDebugger", weight: 50 },
		],
	},
	{
		id: "gitbook",
		name: "GitBook",
		website: "https://www.gitbook.com",
		category: "Website builder",
		signals: [
			{ meta: ["generator", /^GitBook\b/] },
			{ header: ["x-gitbook-route-site", /./] },
		],
	},
	{
		id: "mintlify",
		name: "Mintlify",
		website: "https://www.mintlify.com",
		category: "Website builder",
		signals: [
			{ meta: ["generator", /^Mintlify$/] },
			{ header: ["x-mintlify-client-version", /./] },
		],
	},
	// CMS
	{
		id: "wordpress",
		name: "WordPress",
		website: "https://wordpress.org",
		category: "CMS",
		signals: [
			{ meta: ["generator", /^WordPress ([\d.]+)/i] },
			{ resource: /\/wp-(content|includes)\// },
		],
	},
	{
		id: "ghost",
		name: "Ghost",
		website: "https://ghost.org",
		category: "CMS",
		signals: [
			{ meta: ["generator", /^Ghost ([\d.]+)/] },
			// Portal and search, which Ghost loads from jsDelivr
			{ resource: /cdn\.jsdelivr\.net\/ghost\/(?:portal|sodo-search)@/ },
		],
	},
	{
		id: "drupal",
		name: "Drupal",
		website: "https://www.drupal.org",
		category: "CMS",
		// Backdrop, a fork of Drupal 7, can answer to Drupal's name too
		unless: [{ js: "Backdrop.behaviors" }],
		signals: [
			// the major version, which Drupal writes to both
			{ meta: ["generator", /^Drupal (\d+)/] },
			{ header: ["x-generator", /^Drupal (\d+)/] },
			{ header: ["x-drupal-cache", /./] },
			{ header: ["x-drupal-dynamic-cache", /./] },
			{ js: "drupalSettings" },
			{ js: "Drupal.behaviors" },
			// what its form builder sets on each field, since Drupal 8
			{ dom: "[data-drupal-selector]" },
		],
	},
	{
		id: "joomla",
		name: "Joomla",
		website: "https://www.joomla.org",
		category: "CMS",
		signals: [
			{ meta: ["generator", /^Joomla!/] },
			{ js: "Joomla.getOptions" },
			// the options Joomla hands its scripts, since 3.7
			{ dom: "script.joomla-script-options" },
		],
	},
	{
		id: "aem",
		name: "Adobe Experience Manager",
		website:
			"https://business.adobe.com/products/experience-manager/adobe-experience-manager.html",
		category: "CMS",
		icon: "adobe",
		signals: [
			{ resource: /\/etc\.clientlibs\// },
			{ html: /["'(]\/content\/dam\//, weight: 50 },
		],
	},
	{
		id: "mediawiki",
		name: "MediaWiki",
		website: "https://www.mediawiki.org",
		category: "CMS",
		icon: "wikipedia",
		signals: [
			{ meta: ["generator", /^MediaWiki ([\d.]+)/] },
			{ js: "mw.config" },
		],
	},
	{
		id: "sanity",
		name: "Sanity",
		website: "https://www.sanity.io",
		npm: "sanity",
		category: "CMS",
		signals: [{ resource: /cdn\.sanity\.io\/(?:images|files)\// }],
	},
	{
		id: "contentful",
		name: "Contentful",
		website: "https://www.contentful.com",
		category: "CMS",
		// Each CMS below serves a site's images and files from its own host,
		// which no other tool uses. They are read straight, or inside the
		// address of an image proxy such as Next.js's, which writes the URL
		// it wraps encoded: //host/ as %2F%2Fhost%2F.
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)(?:images|videos|downloads|assets)\.ctfassets\.net(?:\/|%2F)\w+(?:\/|%2F)/,
			},
		],
	},
	{
		id: "prismic",
		name: "Prismic",
		website: "https://prismic.io",
		category: "CMS",
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)images\.prismic\.io(?:\/|%2F)[\w-]+(?:\/|%2F)/,
			},
			// the toolbar its previews load, named after the site's repository
			{ resource: /\/\/static\.cdn\.prismic\.io\/prismic\.js\?/ },
		],
	},
	{
		id: "storyblok",
		name: "Storyblok",
		website: "https://www.storyblok.com",
		category: "CMS",
		// a.storyblok.com, or a-us. and the like in other regions
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)a(?:-[a-z]{2})?\.storyblok\.com(?:\/|%2F)f(?:\/|%2F)\d+(?:\/|%2F)/,
			},
		],
	},
	{
		id: "builder",
		name: "Builder.io",
		website: "https://www.builder.io",
		category: "CMS",
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)cdn\.builder\.io(?:\/|%2F)api(?:\/|%2F)v\d(?:\/|%2F)/,
			},
		],
	},
	{
		id: "strapi",
		name: "Strapi",
		website: "https://strapi.io",
		npm: "@strapi/strapi",
		category: "CMS",
		// the media host of Strapi Cloud; a server of its own has no address
		// that tells it apart
		signals: [
			{ resource: /(?:\/\/|%2F%2F)[\w-]+\.media\.strapiapp\.com(?:\/|%2F)/ },
		],
	},
	{
		id: "directus",
		name: "Directus",
		website: "https://directus.io",
		npm: "directus",
		category: "CMS",
		// a file on Directus Cloud, by the id Directus gives it
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)[\w-]+\.directus\.app(?:\/|%2F)assets(?:\/|%2F)[\da-f]{8}-[\da-f]{4}-/,
			},
		],
	},
	{
		id: "datocms",
		name: "DatoCMS",
		website: "https://www.datocms.com",
		category: "CMS",
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)www\.datocms-assets\.com(?:\/|%2F)\d+(?:\/|%2F)/,
			},
		],
	},
	{
		id: "contentstack",
		name: "Contentstack",
		website: "https://www.contentstack.com",
		category: "CMS",
		// images.contentstack.io, or eu-images.contentstack.com and the like,
		// then the stack's key, which starts with blt
		signals: [
			{
				resource:
					/(?:\/\/|%2F%2F)(?:[a-z]+-)?images\.contentstack\.(?:io|com)(?:\/|%2F)v3(?:\/|%2F)assets(?:\/|%2F)blt/,
			},
		],
	},
	{
		id: "hygraph",
		name: "Hygraph",
		website: "https://hygraph.com",
		category: "CMS",
		signals: [
			{ resource: /(?:\/\/|%2F%2F)[\w-]+\.graphassets\.com(?:\/|%2F)\w+/ },
		],
	},
	// E-commerce
	{
		id: "shopify",
		name: "Shopify",
		website: "https://www.shopify.com",
		category: "E-commerce",
		signals: [
			{ js: "Shopify.shop" },
			{ resource: /cdn\.shopify\.com/ },
			// a headless store, calling the Storefront API
			{ resource: /\.myshopify\.com\/api\/[\d-]+\/graphql/ },
		],
	},
	{
		id: "woocommerce",
		name: "WooCommerce",
		website: "https://woocommerce.com",
		category: "E-commerce",
		implies: ["wordpress"],
		// the plugin's own folder, which only it loads its files from
		signals: [{ resource: /\/wp-content\/plugins\/woocommerce\// }],
	},
	{
		id: "bigcommerce",
		name: "BigCommerce",
		website: "https://www.bigcommerce.com",
		category: "E-commerce",
		signals: [
			// the store's own folder on BigCommerce's file host, s- and its hash
			{ resource: /\/\/cdn\d*\.bigcommerce\.com\/s-\w+\// },
			// what its Stencil themes hand their scripts
			{ js: "BCData" },
		],
	},
	{
		id: "magento",
		name: "Magento",
		website:
			"https://business.adobe.com/products/magento/magento-commerce.html",
		category: "E-commerce",
		icon: "adobe",
		signals: [
			// the folder it deploys a theme's files to, stamped with the deploy
			{ resource: /\/static\/version\d+\/frontend\// },
			// or without the stamp, then a module of Magento's own
			{
				resource: /\/static\/frontend\/[\w-]+\/[\w-]+\/[\w-]+\/Magento_\w+\//,
			},
		],
	},
	{
		id: "prestashop",
		name: "PrestaShop",
		website: "https://www.prestashop.com",
		category: "E-commerce",
		signals: [
			// the store's addresses, which its themes read since 1.7
			{ js: "prestashop.urls" },
			// the files it combines a theme's styles and scripts into
			{
				resource:
					/\/themes\/[\w-]+\/assets\/cache\/(?:theme|head|bottom)-[\w-]+\.(?:css|js)/,
			},
		],
	},
	{
		id: "shopware",
		name: "Shopware",
		website: "https://www.shopware.com",
		category: "E-commerce",
		signals: [
			// the files of its Storefront, wherever the shop serves them from
			{ resource: /\/bundles\/storefront\// },
			// what its Storefront sets on every page, each a common name alone
			{ js: "salesChannelId", weight: 50 },
			{ js: "PluginManager", weight: 50 },
		],
	},
	{
		id: "ecwid",
		name: "Ecwid",
		website: "https://www.ecwid.com",
		category: "E-commerce",
		signals: [
			{ js: "Ecwid.getOwnerId" },
			{ resource: /\/\/app\.ecwid\.com\/script\.js/ },
		],
	},
	{
		id: "salesforce-commerce",
		name: "Salesforce Commerce Cloud",
		website: "https://www.salesforce.com/commerce/",
		category: "E-commerce",
		icon: "salesforce",
		// the paths it serves a store from, kept from its days as Demandware
		signals: [{ resource: /\/on\/demandware\.(?:static|store)\// }],
	},
	{
		id: "rebuy",
		name: "Rebuy",
		website: "https://www.rebuyengine.com",
		category: "E-commerce",
		// the upsell and recommendation widgets a shop loads
		signals: [{ resource: /\/\/cdn\.rebuyengine\.com\/onsite\// }],
	},
	{
		id: "nosto",
		name: "Nosto",
		website: "https://www.nosto.com",
		category: "E-commerce",
		signals: [{ resource: /\/\/connect\.nosto\.com\/script\// }],
	},
	{
		id: "global-e",
		name: "Global-e",
		website: "https://www.global-e.com",
		category: "E-commerce",
		signals: [{ resource: /\/\/crossborder-integration\.global-e\.com\// }],
	},
	// WordPress plugin
	{
		id: "elementor",
		name: "Elementor",
		website: "https://elementor.com",
		category: "WordPress plugin",
		implies: ["wordpress"],
		// Each plugin here loads its files from its own folder under
		// /wp-content/plugins/, which no other plugin uses.
		signals: [
			// its own styles and scripts carry the plugin's version
			{
				resource:
					/\/wp-content\/plugins\/elementor\/assets\/(?:css|js)\/[^?]+\?ver=([\d.]+)/,
			},
			{ resource: /\/wp-content\/plugins\/elementor\// },
			{ dom: "[data-elementor-type]" },
			{ js: "elementorFrontend" },
		],
	},
	{
		id: "yoast",
		name: "Yoast SEO",
		website: "https://yoast.com/product/yoast-seo-wordpress/",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [
			// the comment it writes around its tags, with its version
			{
				html: /<!-- This site is optimized with the Yoast SEO (?:Premium )?plugin v([\d.]+) - https:\/\/yoast\.com\//,
				label: "Yoast's comment in the page's head",
			},
			{ dom: "script.yoast-schema-graph" },
		],
	},
	{
		id: "rankmath",
		name: "Rank Math",
		website: "https://rankmath.com",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [
			{
				html: /<!-- Search Engine Optimization by Rank Math(?: PRO)? - https:\/\/rankmath\.com\/ -->/,
				label: "Rank Math's comment in the page's head",
			},
			{ dom: "script.rank-math-schema, script.rank-math-schema-pro" },
		],
	},
	{
		id: "aioseo",
		name: "All in One SEO",
		website: "https://aioseo.com",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [
			{
				html: /<!-- All in One SEO (?:Pro )?([\d.]+) - aioseo\.com -->/,
				label: "All in One SEO's comment in the page's head",
			},
			{ meta: ["generator", /^All in One SEO (?:Pro )?\(AIOSEO\) ([\d.]+)/] },
		],
	},
	{
		id: "contact-form-7",
		name: "Contact Form 7",
		website: "https://contactform7.com",
		category: "WordPress plugin",
		icon: "contactform7",
		implies: ["wordpress"],
		signals: [
			{
				resource: /\/wp-content\/plugins\/contact-form-7\/[^?]+\?ver=([\d.]+)/,
			},
			{ resource: /\/wp-content\/plugins\/contact-form-7\// },
		],
	},
	{
		id: "wp-rocket",
		name: "WP Rocket",
		website: "https://wp-rocket.me",
		category: "WordPress plugin",
		icon: "wprocket",
		implies: ["wordpress"],
		signals: [
			{ resource: /\/wp-content\/plugins\/wp-rocket\// },
			// what it rewrites a script or image to, to load it late
			{
				dom: "script[type='rocketlazyloadscript'], [data-rocket-src], [data-rocket-defer]",
			},
			{ meta: ["generator", /^WP Rocket ([\d.]+)/] },
		],
	},
	{
		id: "jetpack",
		name: "Jetpack",
		website: "https://jetpack.com",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [{ resource: /\/wp-content\/plugins\/jetpack\// }],
	},
	{
		id: "wpml",
		name: "WPML",
		website: "https://wpml.org",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [
			{ meta: ["generator", /^WPML ver:([\d.]+)/] },
			{ resource: /\/wp-content\/plugins\/sitepress-multilingual-cms\// },
		],
	},
	{
		id: "divi",
		name: "Divi",
		website: "https://www.elegantthemes.com/gallery/divi/",
		category: "WordPress plugin",
		implies: ["wordpress"],
		// a theme, with the builder of the same name inside it
		signals: [
			{ resource: /\/wp-content\/themes\/Divi\// },
			{ meta: ["generator", /^Divi v\.([\d.]+)/] },
		],
	},
	{
		id: "revslider",
		name: "Slider Revolution",
		website: "https://www.sliderrevolution.com",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [
			{ resource: /\/wp-content\/plugins\/revslider\// },
			// the global of its seventh version, a short name alone
			{ js: "SR7", weight: 50 },
		],
	},
	// AI builder
	{
		id: "v0",
		name: "v0",
		website: "https://v0.app",
		category: "AI builder",
		// the generator its Next.js layout sets
		signals: [{ meta: ["generator", /^v0\.(?:app|dev)$/i] }],
	},
	{
		id: "lovable",
		name: "Lovable",
		website: "https://lovable.dev",
		category: "AI builder",
		signals: [
			// the tags its template's index.html ships
			{ meta: ["author", /^Lovable$/] },
			{ meta: ["og:image", /lovable\.dev\/opengraph-image/] },
			{ meta: ["twitter:site", /^@lovable_dev$/] },
			{ resource: /cdn\.gpteng\.co\/gptengineer\.js/ },
			{
				url: /^https?:\/\/[\w-]+\.lovable\.app\//,
				label: "A site on lovable.app",
			},
		],
	},
	{
		id: "bolt",
		name: "Bolt",
		website: "https://bolt.new",
		category: "AI builder",
		signals: [
			{ url: /^https?:\/\/[\w-]+\.bolt\.host\//, label: "A site on bolt.host" },
		],
	},
	{
		id: "replit",
		name: "Replit",
		website: "https://replit.com",
		category: "AI builder",
		signals: [
			// the banner script its templates keep in production builds
			{ resource: /replit\.com\/public\/js\/replit-dev-banner\.js/ },
			{
				url: /^https?:\/\/[\w-]+\.replit\.app\//,
				label: "A site on replit.app",
			},
		],
	},
	{
		id: "base44",
		name: "Base44",
		website: "https://base44.com",
		category: "AI builder",
		signals: [
			// its SDK calls the app's API on base44.app
			{ resource: /\/\/base44\.app\/api\// },
			{
				url: /^https?:\/\/[\w-]+\.base44\.app\//,
				label: "A site on base44.app",
			},
		],
	},
	// UI framework
	{
		id: "react",
		name: "React",
		website: "https://react.dev",
		npm: "react",
		category: "UI framework",
		signals: [
			{ domKey: "__reactFiber$" },
			{ domKey: "__reactContainer$" },
			{ domKey: "_reactRootContainer" },
			// The same keys, as react-dom builds them in its bundle.
			{
				script: /["'`]__react(?:Fiber|Container)\$["'`]\s*\+/,
				label: "react-dom's __reactFiber$ key",
			},
			{ js: "React.version", version: true },
		],
	},
	{
		id: "vue",
		name: "Vue",
		website: "https://vuejs.org",
		npm: "vue",
		category: "UI framework",
		signals: [
			{ dom: "[data-v-app]", prop: "__vue_app__.version" },
			{ js: "__VUE__" },
			{ domKey: "__vue_app__" },
			{
				script: /\.__vue_app__\s*=\s*[\w$]/,
				label: "app.__vue_app__ set on mount",
			},
			{ domKey: "__vue__" },
		],
	},
	{
		id: "svelte",
		name: "Svelte",
		website: "https://svelte.dev",
		npm: "svelte",
		category: "UI framework",
		signals: [
			{ js: "__svelte.v", version: true },
			// Every component adds its version to that set.
			{
				script:
					/__svelte(?:\?\?|\|\|)=\{\}\)\.v(?:\?\?|\|\|)=new Set\)\.add\([`'"]([\d.]+)/,
			},
		],
	},
	{
		id: "solid",
		name: "Solid",
		website: "https://www.solidjs.com",
		npm: "solid-js",
		icon: "solidjs",
		category: "UI framework",
		signals: [
			// Hydration, and the event delegation every rendered app sets up.
			{ js: "_$HY" },
			{ js: "document._$DX_DELEGATE" },
			{ domKey: "$$click" },
			{
				script: /["'`]_\$DX_DELEGATE["'`]/,
				label: "solid-js/web's event delegation key",
			},
			// Solid 2 renamed both: handlers sit under _$$ on each element, and
			// it marks the element an event was handled for
			{ domKey: "_$$click", version: "2" },
			{
				script: /["'`]_\$SOLID_EVENT_OWNER["'`]/,
				label: "@solidjs/web's event owner key",
				version: "2",
			},
		],
	},
	{
		id: "preact",
		name: "Preact",
		website: "https://preactjs.com",
		npm: "preact",
		category: "UI framework",
		signals: [
			// the tree render() keeps on the element it renders into, under the
			// short name Preact's build gives `_children`
			{ domKey: "__k", exact: true },
			// Preact 8 kept each element's props under this key
			{ domKey: "__preactattr_" },
		],
	},
	{
		id: "angular",
		name: "Angular",
		website: "https://angular.dev",
		npm: "@angular/core",
		category: "UI framework",
		signals: [
			{ dom: "[ng-version]", attr: "ng-version" },
			{ js: "getAllAngularRootElements" },
		],
	},
	{
		id: "angularjs",
		name: "AngularJS",
		website: "https://angularjs.org",
		npm: "angular",
		category: "UI framework",
		signals: [
			// AngularJS is 1.x; Angular, its successor, sets no such global
			{ js: "angular.version.full", value: /^1\./, version: true },
			{ dom: "[ng-app], [data-ng-app]", weight: 50 },
			// what it adds to the elements it binds, unless debug info is off
			{ classes: ["ng-scope", "ng-binding", "ng-isolate-scope"], weight: 50 },
		],
	},
	{
		id: "ember",
		name: "Ember",
		website: "https://emberjs.com",
		npm: "ember-source",
		category: "UI framework",
		signals: [{ js: "Ember.VERSION", version: true }],
	},
	{
		id: "lit",
		name: "Lit",
		website: "https://lit.dev",
		npm: "lit",
		category: "UI framework",
		signals: [
			{ js: "litElementVersions", version: true },
			{ js: "litHtmlVersions", version: true },
		],
	},
	{
		id: "alpinejs",
		name: "Alpine.js",
		website: "https://alpinejs.dev",
		npm: "alpinejs",
		category: "UI framework",
		signals: [
			{ js: "Alpine.version", version: true },
			{ dom: "[x-data]", weight: 50 },
		],
	},
	{
		id: "htmx",
		name: "htmx",
		website: "https://htmx.org",
		npm: "htmx.org",
		category: "UI framework",
		signals: [
			{ js: "htmx.version", version: true },
			{ attrPrefix: "hx-", weight: 50 },
		],
	},
	{
		id: "datastar",
		name: "Datastar",
		website: "https://data-star.dev",
		category: "UI framework",
		signals: [
			{
				resource: /starfederation\/datastar|\/datastar(?:-core)?(?:\.min)?\.js/,
			},
			{ attrPrefix: "data-signals", weight: 50 },
			{ attrPrefix: "data-on:", weight: 50 },
		],
	},
	{
		id: "backbone",
		name: "Backbone.js",
		website: "https://backbonejs.org",
		npm: "backbone",
		category: "UI framework",
		icon: "backbonedotjs",
		signals: [{ js: "Backbone.VERSION", version: true }],
	},
	{
		id: "knockout",
		name: "Knockout.js",
		website: "https://knockoutjs.com",
		npm: "knockout",
		category: "UI framework",
		signals: [{ js: "ko.version", version: true }],
	},
	{
		id: "hyperscript",
		name: "_hyperscript",
		website: "https://hyperscript.org",
		npm: "hyperscript.org",
		category: "UI framework",
		signals: [
			{ js: "_hyperscript" },
			{ resource: /_hyperscript(?:\.min)?\.js|hyperscript\.org@/ },
		],
	},
	{
		id: "turbo",
		name: "Turbo",
		website: "https://turbo.hotwired.dev",
		npm: "@hotwired/turbo",
		category: "UI framework",
		icon: "hotwire",
		signals: [
			{ js: "Turbo.session" },
			{ dom: "turbo-frame, turbo-stream-source" },
		],
	},
	{
		id: "stimulus",
		name: "Stimulus",
		website: "https://stimulus.hotwired.dev",
		npm: "@hotwired/stimulus",
		category: "UI framework",
		signals: [
			{
				script: /Stimulus (\d+\.\d+\.\d+)\s+Copyright © \d{4} Basecamp/,
				label: "Stimulus banner",
			},
			// one of its errors, since 3.0
			{
				script: /Stimulus couldn't find a matching outlet\s+element/,
				label: "Stimulus outlet error",
			},
			// the Application the Rails generator puts on window
			{ js: "Stimulus.router" },
			// its action syntax: event->controller#method
			{ dom: "[data-action*='->'][data-action*='#']" },
		],
	},
	// JS library
	{
		id: "tanstack-router",
		name: "TanStack Router",
		website: "https://tanstack.com/router",
		npm: "@tanstack/react-router",
		category: "JS library",
		icon: "tanstack",
		signals: [{ js: "__TSR_ROUTER__" }],
	},
	{
		id: "jquery",
		name: "jQuery",
		website: "https://jquery.com",
		npm: "jquery",
		category: "JS library",
		signals: [{ js: "jQuery.fn.jquery", version: true }],
	},
	{
		id: "jquery-migrate",
		name: "jQuery Migrate",
		website: "https://github.com/jquery/jquery-migrate",
		npm: "jquery-migrate",
		category: "JS library",
		icon: "jquery",
		implies: ["jquery"],
		signals: [{ js: "jQuery.migrateVersion", version: true }],
	},
	{
		id: "threejs",
		name: "Three.js",
		website: "https://threejs.org",
		npm: "three",
		category: "JS library",
		signals: [{ js: "__THREE__", version: true }],
	},
	{
		id: "gsap",
		name: "GSAP",
		website: "https://gsap.com",
		npm: "gsap",
		category: "JS library",
		signals: [{ js: "gsap.version", version: true }],
	},
	{
		id: "mobx",
		name: "MobX",
		website: "https://mobx.js.org",
		npm: "mobx",
		category: "JS library",
		signals: [{ js: "__mobxGlobals" }, { js: "__mobxInstanceCount" }],
	},
	{
		id: "core-js",
		name: "core-js",
		website: "https://github.com/zloirock/core-js",
		npm: "core-js",
		category: "JS library",
		signals: [{ js: "__core-js_shared__.versions.0.version", version: true }],
	},
	{
		id: "prism",
		name: "Prism",
		website: "https://prismjs.com",
		npm: "prismjs",
		category: "JS library",
		signals: [
			{ js: "Prism.languages" },
			{
				dom: "pre[class*='language-'] .token, code[class*='language-'] .token",
			},
		],
	},
	{
		id: "lodash",
		name: "Lodash",
		website: "https://lodash.com",
		npm: "lodash",
		category: "JS library",
		signals: [
			// Underscore has never left 1.x, so a `_.VERSION` of 2 or more is
			// Lodash, even a custom build without the functions below
			{ js: "_.VERSION", value: /^(?:[2-9]|\d{2,})\./, version: true },
			// flatMapDeep is Lodash's own: Underscore has no such function
			{ js: "_.flatMapDeep" },
		],
	},
	{
		id: "modernizr",
		name: "Modernizr",
		website: "https://modernizr.com",
		npm: "modernizr",
		category: "JS library",
		signals: [{ js: "Modernizr._version", version: true }],
	},
	{
		id: "lazysizes",
		name: "LazySizes",
		website: "https://github.com/aFarkas/lazysizes",
		npm: "lazysizes",
		category: "JS library",
		signals: [
			{ script: /\/\*! lazysizes - v(\d+\.\d+\.\d+)/ },
			{ js: "lazySizes.cfg" },
			// the class it moves an image to once loaded, which other loaders
			// borrow
			{ classes: ["lazyloaded"], weight: 50 },
		],
	},
	{
		id: "popper",
		name: "Popper",
		website: "https://popper.js.org",
		npm: "@popperjs/core",
		category: "JS library",
		signals: [
			{ script: /@popperjs\/core v(\d+\.\d+\.\d+)/ },
			{ js: "Popper.createPopper" },
			// Popper 1
			{ js: "Popper.Defaults" },
			// on a tooltip or menu while it is open
			{ attrPrefix: "data-popper-" },
		],
	},
	{
		id: "underscore",
		name: "Underscore.js",
		website: "https://underscorejs.org",
		npm: "underscore",
		category: "JS library",
		icon: "underscoredotjs",
		// Lodash sets `_.VERSION` too, and has runInContext where Underscore
		// does not. A custom Lodash build may leave runInContext out, but
		// its version is 2 or more, and Underscore's has always been 1.x.
		unless: [{ js: "_.runInContext" }],
		signals: [{ js: "_.VERSION", value: /^1\./, version: true }],
	},
	{
		id: "moment",
		name: "Moment.js",
		website: "https://momentjs.com",
		npm: "moment",
		category: "JS library",
		signals: [{ js: "moment.version", version: true }],
	},
	{
		id: "aos",
		name: "AOS",
		website: "https://michalsnik.github.io/aos/",
		npm: "aos",
		category: "JS library",
		signals: [
			{ js: "AOS.refreshHard" },
			// the class it adds to each element it animates
			{ dom: "[data-aos].aos-init" },
		],
	},
	{
		id: "hammerjs",
		name: "Hammer.js",
		website: "https://hammerjs.github.io",
		npm: "hammerjs",
		category: "JS library",
		signals: [{ js: "Hammer.VERSION", version: true }],
	},
	{
		id: "katex",
		name: "KaTeX",
		website: "https://katex.org",
		npm: "katex",
		category: "JS library",
		signals: [{ dom: ".katex" }, { css: /\.katex(?:-display)?\s*\{/ }],
	},
	{
		id: "instant-page",
		name: "Instant.page",
		website: "https://instant.page",
		npm: "instant.page",
		category: "JS library",
		// loaded from its own address, which carries its version
		signals: [{ resource: /\/\/instant\.page\/(\d+\.\d+\.\d+)/ }],
	},
	{
		id: "requirejs",
		name: "RequireJS",
		website: "https://requirejs.org",
		npm: "requirejs",
		category: "JS library",
		signals: [{ js: "requirejs.version", version: true }],
	},
	{
		id: "twemoji",
		name: "Twemoji",
		website: "https://github.com/jdecked/twemoji",
		npm: "@twemoji/api",
		category: "JS library",
		signals: [
			{ js: "twemoji.parse" },
			{ resource: /\/twemoji(?:\.min)?\.js(?:\?|$)/ },
		],
	},
	// UI widget
	{
		id: "jquery-ui",
		name: "jQuery UI",
		website: "https://jqueryui.com",
		npm: "jquery-ui",
		category: "UI widget",
		icon: "jquery",
		implies: ["jquery"],
		signals: [{ js: "jQuery.ui.version", version: true }],
	},
	{
		id: "slick",
		name: "Slick",
		website: "https://kenwheeler.github.io/slick/",
		npm: "slick-carousel",
		category: "UI widget",
		implies: ["jquery"],
		// only the plugin itself: react-slick, which needs no jQuery, writes
		// the same .slick-initialized class on its carousels
		signals: [{ js: "jQuery.fn.slick" }],
	},
	{
		id: "swiper",
		name: "Swiper",
		website: "https://swiperjs.com",
		npm: "swiper",
		category: "UI widget",
		signals: [
			// the banner atop its scripts and stylesheets
			{
				script: /Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/,
			},
			{ css: /Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/ },
			// the class it adds to each slider it starts: `swiper-container-`
			// before Swiper 7
			{ dom: ".swiper-initialized, .swiper-container-initialized" },
			// Swiper Element, its web component
			{ dom: "swiper-container" },
		],
	},
	{
		id: "fancybox",
		name: "FancyBox",
		website: "https://fancyapps.com/fancybox/",
		npm: "@fancyapps/ui",
		category: "UI widget",
		signals: [
			// fancyBox 2 and 3, a jQuery plugin
			{ js: "jQuery.fancybox.version", version: true },
			// Fancybox 4 onwards, part of @fancyapps/ui
			{ js: "Fancybox.version", version: true },
			// its stylesheet, which a bundled Fancybox 4 onwards still ships
			{ css: /\.fancybox__container\b/ },
		],
	},
	{
		id: "lightbox",
		name: "Lightbox",
		website: "https://lokeshdhakar.com/projects/lightbox2/",
		npm: "lightbox2",
		category: "UI widget",
		implies: ["jquery"],
		signals: [
			{
				script: /Lightbox v(\d+\.\d+\.\d+)\s+\*\s+by Lokesh Dhakar/,
				label: "Lightbox banner",
			},
			{ js: "lightbox.imageCountLabel" },
			// the overlay it adds to every page it runs on, before any image
			// is opened
			{ dom: "#lightboxOverlay + #lightbox .lb-outerContainer" },
		],
	},
	{
		id: "owl-carousel",
		name: "Owl Carousel",
		website: "https://owlcarousel2.github.io/OwlCarousel2/",
		npm: "owl.carousel",
		category: "UI widget",
		implies: ["jquery"],
		signals: [
			{
				script: /Owl Carousel v(\d+\.\d+\.\d+)\s+\*\s+Copyright 2013/,
				label: "Owl Carousel banner",
			},
			{ js: "jQuery.fn.owlCarousel" },
			// the class it adds to each carousel it starts, and the wrapper
			// Owl Carousel 1 built around the slides
			{ dom: ".owl-carousel.owl-loaded, .owl-wrapper-outer" },
		],
	},
	{
		id: "isotope",
		name: "Isotope",
		website: "https://isotope.metafizzy.co",
		npm: "isotope-layout",
		category: "UI widget",
		signals: [
			{
				script: /Isotope PACKAGED v(\d+\.\d+\.\d+)/,
				label: "Isotope banner",
			},
			{ js: "Isotope.LayoutMode" },
			// Isotope 1, a jQuery plugin
			{ js: "jQuery.Isotope" },
		],
	},
	{
		id: "select2",
		name: "Select2",
		website: "https://select2.org",
		npm: "select2",
		category: "UI widget",
		implies: ["jquery"],
		// SelectWoo, WooCommerce's fork, answers to the same plugin name and
		// writes the same classes
		unless: [{ js: "jQuery.fn.selectWoo" }],
		signals: [
			{
				script: /\/\*!\s*(?:\*\s*)?Select2 (\d+\.\d+\.\d+)/,
				label: "Select2 banner",
			},
			{ js: "jQuery.fn.select2.defaults" },
			// on each select it replaces, since Select2 4
			{ dom: "select.select2-hidden-accessible" },
		],
	},
	{
		id: "photoswipe",
		name: "PhotoSwipe",
		website: "https://photoswipe.com",
		npm: "photoswipe",
		category: "UI widget",
		signals: [
			// PhotoSwipe 5, its core and its lightbox
			{
				script:
					/PhotoSwipe(?: Lightbox)? (\d+\.\d+\.\d+) - https:\/\/photoswipe\.com/,
				label: "PhotoSwipe 5 banner",
			},
			// PhotoSwipe 4
			{
				script: /PhotoSwipe - v(\d+\.\d+\.\d+) - /,
				label: "PhotoSwipe 4 banner",
			},
			{ js: "PhotoSwipeUI_Default" },
			{ js: "PhotoSwipeLightbox" },
			// the sizes PhotoSwipe 5 needs on each link it opens, and the
			// template PhotoSwipe 4 needs in the page
			{ dom: "a[data-pswp-width], .pswp .pswp__scroll-wrap" },
		],
	},
	{
		id: "flickity",
		name: "Flickity",
		website: "https://flickity.metafizzy.co",
		npm: "flickity",
		category: "UI widget",
		signals: [
			{
				script: /Flickity PACKAGED v(\d+\.\d+\.\d+)/,
				label: "Flickity banner",
			},
			{ js: "Flickity.Cell" },
			// the class it adds to each carousel it starts
			{ dom: ".flickity-enabled" },
		],
	},
	// Code editor
	{
		id: "monaco",
		name: "Monaco Editor",
		website: "https://microsoft.github.io/monaco-editor/",
		npm: "monaco-editor",
		category: "Code editor",
		icon: "microsoft",
		signals: [
			{ js: "monaco.editor" },
			// the element it draws each editor in
			{ dom: ".monaco-editor" },
			{ resource: /monaco-editor@(\d+\.\d+\.\d+)/ },
		],
	},
	{
		id: "codemirror",
		name: "CodeMirror",
		website: "https://codemirror.net",
		npm: "codemirror",
		category: "Code editor",
		signals: [
			// version 5 keeps its API, and its version, on a global
			{ js: "CodeMirror.version", version: true },
			// the editor and its content, as versions 6 and 5 draw them
			{ dom: ".cm-editor .cm-content" },
			{ dom: ".CodeMirror .CodeMirror-code" },
		],
	},
	{
		id: "ace",
		name: "Ace",
		website: "https://ace.c9.io",
		npm: "ace-builds",
		category: "Code editor",
		signals: [{ js: "ace.version", version: true }, { dom: ".ace_editor" }],
	},
	{
		id: "sandpack",
		name: "Sandpack",
		website: "https://sandpack.codesandbox.io",
		npm: "@codesandbox/sandpack-react",
		category: "Code editor",
		icon: "codesandbox",
		signals: [
			// the bundler it runs the code in, on CodeSandbox's servers or a
			// copy of its own
			{
				resource:
					/\/\/\d+-\d+-\d+-sandpack\.codesandbox\.io\/|\/\/[\w-]+\.sandpack-bundler[\w-]*\.pages\.dev\//,
			},
			{ dom: ".sp-wrapper .sp-layout" },
		],
	},
	// Component library
	{
		id: "tailwind-plus",
		name: "Tailwind Plus",
		website: "https://tailwindcss.com/plus",
		category: "Component library",
		icon: "tailwindcss",
		implies: ["tailwindcss"],
		signals: [
			{
				dom: "el-dropdown, el-menu, el-dialog, el-popover, el-tab-group, el-select, el-autocomplete, el-command-palette, el-disclosure, el-copyable",
			},
			{ resource: /@tailwindplus\/elements/ },
		],
	},
	{
		id: "base-ui",
		name: "Base UI",
		website: "https://base-ui.com",
		npm: "@base-ui/react",
		category: "Component library",
		signals: [
			// Triggers carry one at rest; open parts add more.
			{ attrPrefix: "data-base-ui-" },
			// What survives minifying: its error URL, passed to the function
			// that builds its errors, and its event helper.
			{
				script:
					/\(\s*["'`]https:\/\/base-ui\.com\/production-error["'`]|preventBaseUIHandler\s*[:=(]/,
				label: "Base UI's error URL or event helper",
			},
		],
	},
	{
		id: "radix",
		name: "Radix UI",
		website: "https://www.radix-ui.com",
		npm: "radix-ui",
		category: "Component library",
		signals: [
			{
				dom: "[data-radix-collection-item], [data-radix-popper-content-wrapper], [data-radix-scroll-area-viewport], [id^='radix-']",
			},
		],
	},
	{
		id: "headlessui",
		name: "Headless UI",
		website: "https://headlessui.com",
		npm: "@headlessui/react",
		category: "Component library",
		signals: [{ dom: "[data-headlessui-state], [id^='headlessui-']" }],
	},
	{
		id: "shadcn",
		name: "shadcn/ui",
		website: "https://ui.shadcn.com",
		category: "Component library",
		requires: ["tailwindcss"],
		signals: [
			// slot names only shadcn/ui writes
			{
				dom: "[data-slot='dropdown-menu-trigger'], [data-slot='dialog-content'], [data-slot='sidebar-provider'], [data-slot='navigation-menu']",
			},
			// HeroUI writes button and card slots too, so these need its theme
			{ dom: "[data-slot='button'], [data-slot='card']", weight: 50 },
			// its theme, set or read: a large stylesheet can end past what is read
			{ css: /--popover-foreground[:)]/, weight: 50 },
		],
	},
	{
		id: "mui",
		name: "MUI",
		website: "https://mui.com",
		npm: "@mui/material",
		category: "Component library",
		implies: ["react"],
		signals: [
			{
				classes: [
					"MuiButtonBase-root",
					"MuiButton-root",
					"MuiSvgIcon-root",
					"MuiTypography-root",
					"MuiPaper-root",
					"MuiBox-root",
					"MuiStack-root",
					"MuiContainer-root",
				],
				min: 1,
			},
		],
	},
	{
		id: "chakra-ui",
		name: "Chakra UI",
		website: "https://chakra-ui.com",
		npm: "@chakra-ui/react",
		category: "Component library",
		icon: "chakraui",
		implies: ["react"],
		signals: [
			{ css: /--chakra-(?:colors|space|sizes|radii|fontSizes)-/ },
			{
				classes: [
					"chakra-button",
					"chakra-stack",
					"chakra-text",
					"chakra-heading",
					"chakra-container",
					"chakra-link",
					"chakra-icon",
				],
				min: 2,
			},
		],
	},
	{
		id: "mantine",
		name: "Mantine",
		website: "https://mantine.dev",
		npm: "@mantine/core",
		category: "Component library",
		implies: ["react"],
		signals: [
			{ dom: "html[data-mantine-color-scheme]" },
			{ css: /--mantine-(?:color|spacing|radius|font-size)-/ },
		],
	},
	{
		id: "ant-design",
		name: "Ant Design",
		website: "https://ant.design",
		npm: "antd",
		icon: "antdesign",
		category: "Component library",
		implies: ["react"],
		signals: [
			// the style tags its CSS-in-JS writes
			{ dom: "style[data-css-hash]" },
			{
				classes: [
					"ant-btn",
					"ant-layout",
					"ant-typography",
					"ant-space",
					"ant-input",
					"ant-menu",
					"ant-card",
					"ant-select",
					"ant-table",
					"ant-modal",
					"ant-form",
					"ant-dropdown",
				],
				min: 2,
			},
		],
	},
	{
		id: "element-plus",
		name: "Element Plus",
		website: "https://element-plus.org",
		npm: "element-plus",
		category: "Component library",
		implies: ["vue"],
		signals: [{ css: /--el-color-primary:/ }],
	},
	{
		id: "angular-material",
		name: "Angular Material",
		website: "https://material.angular.dev",
		npm: "@angular/material",
		category: "Component library",
		implies: ["angular"],
		signals: [
			{ css: /--mat-sys-[a-z-]+:/ },
			{
				classes: [
					"mat-mdc-button",
					"mat-mdc-icon-button",
					"mat-mdc-form-field",
					"mat-mdc-card",
					"mat-mdc-tab",
					"mat-mdc-list",
					"mat-mdc-chip",
					"mat-mdc-menu-panel",
				],
				min: 1,
			},
		],
	},
	{
		id: "carbon",
		name: "Carbon",
		website: "https://carbondesignsystem.com",
		npm: "@carbon/react",
		category: "Component library",
		signals: [
			{ css: /\.cds--[a-z]/ },
			{
				classes: [
					"cds--btn",
					"cds--header",
					"cds--side-nav",
					"cds--grid",
					"cds--text-input",
					"cds--list-box",
					"cds--modal",
					"cds--tabs",
				],
				min: 1,
			},
		],
	},
	{
		id: "heroui",
		name: "HeroUI",
		website: "https://www.heroui.com",
		npm: "@heroui/react",
		category: "Component library",
		implies: ["react"],
		signals: [
			// HeroUI 3's stylesheet, by selectors only it writes
			{ css: /\.list-box-item__indicator|\.scroll-shadow--hide-scrollbar/ },
			// HeroUI 2, and NextUI as it was named before 2025
			{ css: /--(?:heroui|nextui)-(?:font-size|radius|background|primary)/ },
		],
	},
	{
		id: "kobalte",
		name: "Kobalte",
		website: "https://kobalte.dev",
		npm: "@kobalte/core",
		category: "Component library",
		implies: ["solid"],
		signals: [{ attrPrefix: "data-kb-" }],
	},
	{
		id: "daisyui",
		name: "daisyUI",
		website: "https://daisyui.com",
		npm: "daisyui",
		category: "Component library",
		implies: ["tailwindcss"],
		signals: [
			{ css: /daisyUI ([\d.]+)/ },
			// a theme variable only daisyUI defines
			{ css: /--radius-selector:/ },
		],
	},
	{
		id: "flowbite",
		name: "Flowbite",
		website: "https://flowbite.com",
		npm: "flowbite",
		category: "Component library",
		signals: [{ js: "initFlowbite" }, { js: "FlowbiteInstances" }],
	},
	{
		id: "react-aria",
		name: "React Aria",
		website: "https://react-spectrum.adobe.com/react-aria/",
		npm: "react-aria",
		category: "Component library",
		implies: ["react"],
		signals: [{ attrPrefix: "data-react-aria-" }, { dom: "[data-rac]" }],
	},
	{
		id: "web-awesome",
		name: "Web Awesome",
		website: "https://webawesome.com",
		npm: "@awesome.me/webawesome",
		category: "Component library",
		icon: "webawesome",
		signals: [
			{
				dom: "wa-button, wa-icon, wa-input, wa-dialog, wa-dropdown, wa-tooltip, wa-card, wa-tab-group, wa-select, wa-switch",
			},
		],
	},
	{
		id: "primevue",
		name: "PrimeVue",
		website: "https://primevue.org",
		npm: "primevue",
		category: "Component library",
		// PrimeVue, PrimeReact and PrimeNG share their class and attribute
		// names, so each is the one for the framework the page runs
		requires: ["vue"],
		signals: [{ dom: ".p-component, [data-pc-name]" }],
	},
	{
		id: "primereact",
		name: "PrimeReact",
		website: "https://primereact.org",
		npm: "primereact",
		category: "Component library",
		requires: ["react"],
		signals: [{ dom: ".p-component, [data-pc-name]" }],
	},
	{
		id: "primeng",
		name: "PrimeNG",
		website: "https://primeng.org",
		npm: "primeng",
		category: "Component library",
		requires: ["angular"],
		signals: [{ dom: ".p-component, [data-pc-name]" }],
	},
	{
		id: "vuetify",
		name: "Vuetify",
		website: "https://vuetifyjs.com",
		npm: "vuetify",
		category: "Component library",
		implies: ["vue"],
		// the root every Vuetify app renders into
		signals: [{ dom: ".v-application" }],
	},
	{
		id: "quasar",
		name: "Quasar",
		website: "https://quasar.dev",
		npm: "quasar",
		category: "Component library",
		implies: ["vue"],
		signals: [
			{
				classes: [
					"q-layout",
					"q-page-container",
					"q-focus-helper",
					"q-btn__content",
					"q-toolbar",
				],
				min: 2,
			},
		],
	},
	{
		id: "naive-ui",
		name: "Naive UI",
		website: "https://www.naiveui.com",
		npm: "naive-ui",
		category: "Component library",
		implies: ["vue"],
		signals: [
			// the styles it writes at runtime, each tagged with its component
			{ dom: "style[cssr-id^='n-']" },
			// the tag it puts its styles after, when a site places it
			{ dom: "meta[name='naive-ui-style']" },
		],
	},
	{
		id: "arco-design",
		name: "Arco Design",
		website: "https://arco.design",
		npm: "@arco-design/web-react",
		category: "Component library",
		signals: [
			{
				classes: [
					"arco-btn",
					"arco-select",
					"arco-input",
					"arco-icon",
					"arco-space",
					"arco-menu",
					"arco-trigger",
					"arco-layout",
				],
				min: 2,
			},
		],
	},
	{
		id: "zag",
		name: "Zag.js",
		website: "https://zagjs.com",
		npm: "@zag-js/core",
		category: "Component library",
		// the scope and part it names each element of a widget by, which Ark
		// UI and Chakra UI 3 write through it, with an id built from them and
		// the text direction. PrimeReact names its parts the same way, but
		// without either.
		signals: [{ dom: "[data-scope][data-part][dir][id*=':']" }],
	},
	{
		id: "reka-ui",
		name: "Reka UI",
		website: "https://reka-ui.com",
		npm: "reka-ui",
		category: "Component library",
		icon: "rekaui",
		implies: ["vue"],
		signals: [{ attrPrefix: "data-reka-" }],
	},
	{
		id: "melt-ui",
		name: "Melt UI",
		website: "https://www.melt-ui.com",
		npm: "@melt-ui/svelte",
		category: "Component library",
		implies: ["svelte"],
		signals: [{ attrPrefix: "data-melt-" }],
	},
	{
		id: "ui-sdk",
		name: "UI SDK",
		website: "https://ui-sdk.dev",
		category: "Component library",
		signals: [
			// the key it keeps its stylesheets under, in its code for every
			// framework
			{
				script: /Symbol\.for\(["'`]ui-sdk\.styles@1["'`]\)/,
				label: "@ui-sdk/core's stylesheet key",
			},
			// the live regions it announces changes in
			{ dom: "[data-ui-sdk-announcer]" },
		],
	},
	{
		id: "vaadin",
		name: "Vaadin",
		website: "https://vaadin.com",
		category: "Component library",
		// each of its web components registers here, with its version
		signals: [{ js: "Vaadin.registrations.0.version", version: true }],
	},
	// CSS framework
	{
		id: "yummacss",
		name: "Yumma CSS",
		website: "https://yummacss.com",
		npm: "yummacss",
		category: "CSS framework",
		signals: [
			{ file: "/yumma.config.mjs", content: /yummacss/ },
			{ file: "/yummacss.config.mjs", content: /yummacss/ },
			// Property initials, a colon, value initials: no other framework
			// generates `.d\:f{display:flex}`.
			{
				css: /\.(?:d\\:(?:f|g|b|if|none)\{display|ai\\:c\{align-items|jc\\:(?:sb|c)\{justify-content)/,
			},
			{
				classes: [
					"d:f",
					"d:g",
					"d:if",
					"ai:c",
					"jc:sb",
					"jc:c",
					"fd:c",
					"fw:500",
					"fw:600",
					"c:p",
					"w:100%",
					"td:none",
				],
				min: 2,
			},
		],
	},
	{
		id: "tailwindcss",
		name: "Tailwind CSS",
		website: "https://tailwindcss.com",
		npm: "tailwindcss",
		category: "CSS framework",
		signals: [
			{ css: /tailwindcss v([\d.]+)/ },
			// Minifiers often drop the banner. What stays: Tailwind's reset of
			// its own variables, and in v4 an @property for each of them.
			{
				css: /@property --tw-|--tw-(?:ring-offset-shadow|shadow|border-spacing-x):/,
			},
			{ resource: /cdn\.tailwindcss\.com|@tailwindcss\/browser/ },
		],
	},
	{
		id: "bootstrap",
		name: "Bootstrap",
		website: "https://getbootstrap.com",
		npm: "bootstrap",
		category: "CSS framework",
		signals: [
			{ css: /Bootstrap\s+v([\d.]+)/ },
			// its stylesheet by its own name, when the stylesheet isn't read
			{ resource: /\/bootstrap(?:\.min)?\.css(?:\?|$)/ },
			{ js: "bootstrap.Tooltip.VERSION", version: true },
		],
	},
	{
		id: "bulma",
		name: "Bulma",
		website: "https://bulma.io",
		npm: "bulma",
		category: "CSS framework",
		signals: [
			{ css: /bulma\.io v([\d.]+)/ },
			{ css: /--bulma-(?:scheme|primary|control)-/ },
		],
	},
	{
		id: "animate-css",
		name: "Animate.css",
		website: "https://animate.style",
		npm: "animate.css",
		category: "CSS framework",
		signals: [
			// the banner atop its stylesheet, under each of the sites it has had
			{
				css: /animate\.css -\s?https?:\/\/\S+\s+\*\s+Version - (\d+\.\d+\.\d+)/,
			},
			// the class every animation needs since Animate.css 4
			{ classes: ["animate__animated"] },
		],
	},
	{
		id: "uikit",
		name: "UIkit",
		website: "https://getuikit.com",
		npm: "uikit",
		category: "CSS framework",
		signals: [{ js: "UIkit.version", version: true }],
	},
	{
		id: "foundation",
		name: "Foundation",
		website: "https://get.foundation",
		npm: "foundation-sites",
		category: "CSS framework",
		signals: [{ js: "Foundation.version", version: true }],
	},
	{
		id: "pico-css",
		name: "Pico CSS",
		website: "https://picocss.com",
		npm: "@picocss/pico",
		category: "CSS framework",
		signals: [
			{ css: /Pico CSS ✨ v([\d.]+)/ },
			// its variables, which every rule reads
			{ css: /--pico-(?:font-family|line-height|spacing|border-radius):/ },
		],
	},
	{
		id: "unocss",
		name: "UnoCSS",
		website: "https://unocss.dev",
		npm: "unocss",
		category: "CSS framework",
		// the variables its preflight resets and its utilities read
		signals: [
			{
				css: /--un-(?:content|rotate|ring-width|shadow|bg-opacity|border-opacity|text-opacity):/,
			},
		],
	},
	// CSS-in-JS
	{
		id: "stylex",
		name: "StyleX",
		website: "https://stylexjs.com",
		npm: "@stylexjs/stylex",
		category: "CSS-in-JS",
		signals: [
			// StyleX compiles every style to an atomic class named x and a hash,
			// so its elements carry runs of them
			{
				html: /class="(?:x[0-9a-z]{5,9} ){4,}x[0-9a-z]{5,9}"/,
				label: "Runs of atomic classes like x1n2onr6",
			},
		],
	},
	{
		id: "styled-components",
		name: "styled-components",
		website: "https://styled-components.com",
		npm: "styled-components",
		category: "CSS-in-JS",
		icon: "styledcomponents",
		signals: [
			{ dom: "style[data-styled-version]", attr: "data-styled-version" },
			{ dom: "style[data-styled]" },
		],
	},
	{
		id: "emotion",
		name: "Emotion",
		website: "https://emotion.sh",
		npm: "@emotion/react",
		category: "CSS-in-JS",
		signals: [{ dom: "style[data-emotion]" }],
	},
	{
		id: "panda-css",
		name: "Panda CSS",
		website: "https://panda-css.com",
		npm: "@pandacss/dev",
		category: "CSS-in-JS",
		icon: "pandacss",
		// the variable Panda writes into every stylesheet it generates
		signals: [{ css: /--made-with-panda:/ }],
	},
	{
		id: "goober",
		name: "Goober",
		website: "https://goober.rocks",
		npm: "goober",
		category: "CSS-in-JS",
		// the <style> element it writes its rules into
		signals: [{ dom: "style#_goober" }],
	},
	// Icon set
	{
		id: "lucide",
		name: "Lucide",
		website: "https://lucide.dev",
		npm: "lucide",
		category: "Icon set",
		// lucide-react and the lucide package both write the icon's name as a class
		signals: [{ dom: "svg.lucide" }],
	},
	{
		id: "tabler-icons",
		name: "Tabler Icons",
		website: "https://tabler.io/icons",
		npm: "@tabler/icons",
		category: "Icon set",
		signals: [
			{ dom: "svg.tabler-icon" },
			// the webfont: <i class="ti ti-home">
			{ dom: "i.ti[class*='ti-']" },
			{ css: /font-family:\s*["']?tabler-icons/ },
		],
	},
	{
		id: "phosphor",
		name: "Phosphor Icons",
		website: "https://phosphoricons.com",
		npm: "@phosphor-icons/web",
		category: "Icon set",
		signals: [
			// @phosphor-icons/react's default context, which minifiers keep
			{
				script:
					/size:\s*"1em",\s*weight:\s*"regular",\s*mirrored:\s*(?:!1|false)/,
				label: "IconContext: 1em, regular weight, not mirrored",
			},
			{ css: /font-family:\s*["']?Phosphor/ },
			// its icons are drawn on a 256 grid at 1em; others use 256 too
			{ dom: "svg[viewBox='0 0 256 256'][width='1em']", weight: 50 },
		],
	},
	{
		id: "iconoir",
		name: "Iconoir",
		website: "https://iconoir.com",
		npm: "iconoir",
		category: "Icon set",
		signals: [
			// iconoir-react: 1.5em with a color attribute, which few others set
			{
				dom: "svg[width='1.5em'][height='1.5em'][color='currentColor']",
			},
			// the CSS version: <i class="iconoir-home">
			{ dom: "[class^='iconoir-'], [class*=' iconoir-']" },
		],
	},
	{
		id: "radix-icons",
		name: "Radix Icons",
		website: "https://www.radix-ui.com/icons",
		npm: "@radix-ui/react-icons",
		category: "Icon set",
		icon: "radix",
		// drawn on a 15 grid, which is Radix Icons' own, but any 15px icon is
		// too, so it counts only beside Radix UI
		requires: ["radix"],
		signals: [{ dom: "svg[width='15'][height='15'][viewBox='0 0 15 15']" }],
	},
	{
		id: "hugeicons",
		name: "Hugeicons",
		website: "https://hugeicons.com",
		npm: "@hugeicons/core-free-icons",
		category: "Icon set",
		// its markup is a plain 24px SVG; its component keeps this prop name
		signals: [
			{
				script: /disableSecondaryOpacity\s*[:=]/,
				label: "the disableSecondaryOpacity prop",
			},
		],
	},
	{
		id: "font-awesome",
		name: "Font Awesome",
		website: "https://fontawesome.com",
		npm: "@fortawesome/fontawesome-free",
		category: "Icon set",
		icon: "fontawesome",
		signals: [
			{ css: /Font Awesome (?:Free|Pro) ([\d.]+)/ },
			{
				resource: /kit\.fontawesome\.com|use\.fontawesome\.com|font-?awesome/i,
			},
			{ dom: "svg.svg-inline--fa" },
		],
	},
	// Font service
	{
		id: "google-fonts",
		name: "Google Fonts",
		website: "https://fonts.google.com",
		icon: "google",
		category: "Font service",
		signals: [
			{ resource: /fonts\.(?:googleapis|gstatic)\.com\/./ },
			// an @font-face of the site's own pointing at Google's font files
			{ css: /url\(["']?https:\/\/fonts\.gstatic\.com\/s\// },
		],
	},
	{
		id: "adobe-fonts",
		name: "Adobe Fonts",
		website: "https://fonts.adobe.com",
		category: "Font service",
		icon: "adobefonts",
		signals: [{ resource: /use\.typekit\.net\/|p\.typekit\.net\// }],
	},
	{
		id: "bunny-fonts",
		name: "Bunny Fonts",
		website: "https://fonts.bunny.net",
		category: "Font service",
		// its stylesheet, asked for by family as Google Fonts' is
		signals: [{ resource: /\/\/fonts\.bunny\.net\/css2?\?family=/ }],
	},
	{
		id: "fontsource",
		name: "Fontsource",
		website: "https://fontsource.org",
		category: "Font service",
		signals: [
			// a font file as its packages name them, family, subset, weight and
			// style, which a bundler keeps and adds a hash to:
			// instrument-serif-latin-400-normal-DnYpCC2O.woff2,
			// geist-mono-latin-wght-normal.woff2
			{
				resource:
					/\/[a-z0-9]+(?:-[a-z0-9]+)*-(?:latin|latin-ext|cyrillic|cyrillic-ext|greek|greek-ext|vietnamese|hebrew|arabic|devanagari|thai|math|symbols|japanese|korean|chinese-simplified|chinese-traditional)-(?:[1-9]00|wght|opsz|slnt|wdth|standard|full)-(?:normal|italic)(?:-[A-Za-z0-9_-]{6,12})?\.woff2?(?:\?|$)/,
			},
			// its own CDN
			{ resource: /\/\/cdn\.jsdelivr\.net\/fontsource\/fonts\// },
			// the comment above each @font-face, when the build keeps comments
			{
				css: /\/\* [a-z0-9-]+-(?:latin|latin-ext|cyrillic|greek|vietnamese)-(?:[1-9]00|wght)-(?:normal|italic) \*\//,
			},
		],
	},
	// Build tool
	{
		id: "vite",
		name: "Vite",
		website: "https://vite.dev",
		npm: "vite",
		category: "Build tool",
		signals: [
			{ resource: /\/@vite\/client/ },
			// Vite's modulepreload polyfill opens the entry chunk.
			{
				script:
					/relList;?\s*if\s*\(\s*[\w$]+\s*&&\s*[\w$]+\.supports\s*&&\s*[\w$]+\.supports\(\s*["'`]modulepreload/,
				label: "its modulepreload polyfill",
			},
			{
				html: /<script type="module" crossorigin src="[^"]*\/assets\/[\w.-]+-[\w-]{8}\.js"/,
				weight: 50,
			},
		],
	},
	{
		id: "rolldown",
		name: "Rolldown",
		website: "https://rolldown.rs",
		npm: "rolldown",
		category: "Build tool",
		requires: ["vite"],
		// Vite 8 builds with Rolldown and minifies with Oxc, which writes the
		// same polyfill with template literals.
		signals: [
			{
				script: /createElement\(`link`\)\.relList/,
				label: "the polyfill, minified by Oxc",
			},
		],
	},
	{
		id: "turbopack",
		name: "Turbopack",
		website: "https://turbo.build/pack",
		category: "Build tool",
		signals: [
			{ js: "TURBOPACK" },
			{ resource: /\/_next\/static\/chunks\/turbopack-/ },
		],
	},
	{
		id: "webpack",
		name: "Webpack",
		website: "https://webpack.js.org",
		npm: "webpack",
		category: "Build tool",
		signals: [{ jsPrefix: "webpackChunk" }, { js: "webpackJsonp" }],
	},
	{
		id: "parcel",
		name: "Parcel",
		website: "https://parceljs.org",
		npm: "parcel",
		category: "Build tool",
		signals: [{ jsPrefix: "parcelRequire" }],
	},
	// Hosting platform
	{
		id: "vercel",
		name: "Vercel",
		website: "https://vercel.com",
		category: "Hosting platform",
		signals: [
			{ header: ["x-vercel-id", /./] },
			{ header: ["server", /^vercel$/i] },
		],
	},
	{
		id: "netlify",
		name: "Netlify",
		website: "https://www.netlify.com",
		category: "Hosting platform",
		signals: [
			{ header: ["x-nf-request-id", /./] },
			{ header: ["server", /^netlify$/i] },
		],
	},
	{
		id: "cloudflare",
		name: "Cloudflare",
		website: "https://www.cloudflare.com",
		category: "Hosting platform",
		signals: [
			{ header: ["cf-ray", /./] },
			{ header: ["server", /^cloudflare$/i] },
		],
	},
	{
		id: "github",
		name: "GitHub Pages",
		website: "https://pages.github.com",
		category: "Hosting platform",
		// github.com sends the same server header as the sites it hosts
		unless: [{ url: /^https?:\/\/(?:[\w-]+\.)*github\.com\// }],
		signals: [{ header: ["server", /^GitHub\.com$/i] }],
	},
	{
		id: "fly",
		name: "Fly.io",
		website: "https://fly.io",
		category: "Hosting platform",
		signals: [{ header: ["fly-request-id", /./] }],
	},
	{
		id: "render",
		name: "Render",
		website: "https://render.com",
		category: "Hosting platform",
		signals: [{ header: ["rndr-id", /./] }],
	},
	{
		id: "heroku",
		name: "Heroku",
		website: "https://www.heroku.com",
		category: "Hosting platform",
		// its routers: vegur, the newer heroku-router, and Private Spaces'
		signals: [{ header: ["via", /\b(?:vegur|heroku-router|spaces-router)\b/] }],
	},
	{
		id: "deno-deploy",
		name: "Deno Deploy",
		website: "https://deno.com/deploy",
		icon: "deno",
		category: "Hosting platform",
		signals: [
			{ header: ["x-deno-trace-id", /./] },
			{ header: ["via", /deno-cluster\.net/] },
		],
	},
	{
		id: "platformsh",
		name: "Platform.sh",
		website: "https://upsun.com",
		icon: "platformdotsh",
		category: "Hosting platform",
		// Upsun, as it is now named, sends the same headers
		signals: [
			{ header: ["x-platform-router", /./] },
			{ header: ["x-platform-cluster", /./] },
		],
	},
	{
		id: "kinsta",
		name: "Kinsta",
		website: "https://kinsta.com",
		category: "Hosting platform",
		signals: [{ header: ["x-kinsta-cache", /./] }],
	},
	{
		id: "railway",
		name: "Railway",
		website: "https://railway.com",
		category: "Hosting platform",
		signals: [
			{ header: ["x-railway-request-id", /./] },
			{ header: ["x-railway-edge", /./] },
		],
	},
	{
		id: "aws",
		name: "Amazon Web Services",
		website: "https://aws.amazon.com",
		category: "Hosting platform",
		signals: [
			// Elastic Load Balancing names itself: awselb/2.0 for an
			// Application Load Balancer, awselb for a Classic one
			{ header: ["server", /^awselb(?:\/[\d.]+)?$/] },
			// API Gateway's request id
			{ header: ["x-amz-apigw-id", /./] },
		],
	},
	{
		id: "amazon-s3",
		name: "Amazon S3",
		website: "https://aws.amazon.com/s3",
		category: "Hosting platform",
		icon: "aws",
		implies: ["aws"],
		signals: [
			{ header: ["server", /^AmazonS3$/] },
			{ header: ["x-amz-bucket-region", /./] },
		],
	},
	{
		id: "hostinger",
		name: "Hostinger",
		website: "https://www.hostinger.com",
		category: "Hosting platform",
		// Hostinger's own CDN, in front of the sites it hosts
		signals: [
			{ header: ["server", /^hcdn$/] },
			{ header: ["x-hcdn-request-id", /./] },
		],
	},
	{
		id: "godaddy",
		name: "GoDaddy",
		website: "https://www.godaddy.com",
		category: "Hosting platform",
		// Websites + Marketing, GoDaddy's site builder, serves its images and
		// scripts from GoDaddy's own wsimg.com
		signals: [
			{ meta: ["generator", /Go Daddy Website Builder/] },
			{ resource: /^https:\/\/(?:img\d*|isteam)\.wsimg\.com\// },
		],
	},
	{
		id: "readthedocs",
		name: "Read the Docs",
		website: "https://about.readthedocs.com",
		category: "Hosting platform",
		signals: [
			{ header: ["x-rtd-domain", /./] },
			{ meta: ["readthedocs-project-slug", /./] },
		],
	},
	{
		id: "google-cloud",
		name: "Google Cloud",
		website: "https://cloud.google.com",
		category: "Hosting platform",
		signals: [
			// "1.1 google", the Via its load balancers add
			{ header: ["via", /(?:^|,\s*)1\.1 google(?:,|$)/i] },
			// a file served from Cloud Storage
			{ header: ["x-goog-generation", /^\d+$/] },
		],
	},
	{
		id: "wordpress-vip",
		name: "WordPress VIP",
		website: "https://wpvip.com",
		category: "Hosting platform",
		implies: ["wordpress"],
		signals: [{ header: ["x-powered-by", /WordPress VIP/] }],
	},
	// CDN
	{
		id: "cloudfront",
		name: "Amazon CloudFront",
		website: "https://aws.amazon.com/cloudfront",
		category: "CDN",
		icon: "aws",
		implies: ["aws"],
		signals: [
			{ header: ["x-amz-cf-id", /./] },
			{ header: ["via", /cloudfront/i] },
		],
	},
	{
		id: "fastly",
		name: "Fastly",
		website: "https://www.fastly.com",
		category: "CDN",
		signals: [
			{ header: ["x-fastly-request-id", /./] },
			// the served-by name is Fastly's cache, the via its Varnish
			// one cache's name, or each one the response went through
			{
				header: ["x-served-by", /^cache-[a-z0-9-]+(?:, ?cache-[a-z0-9-]+)*$/i],
				weight: 50,
			},
			{ header: ["via", /varnish/i], weight: 50 },
			{ header: ["vary", /Fastly-SSL/i], weight: 50 },
		],
	},
	{
		id: "cdnjs",
		name: "cdnjs",
		website: "https://cdnjs.com",
		category: "CDN",
		signals: [{ resource: /^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\// }],
	},
	{
		id: "jsdelivr",
		name: "jsDelivr",
		website: "https://www.jsdelivr.com",
		category: "CDN",
		signals: [{ resource: /^https:\/\/cdn\.jsdelivr\.net\// }],
	},
	{
		id: "unpkg",
		name: "unpkg",
		website: "https://unpkg.com",
		category: "CDN",
		signals: [{ resource: /^https:\/\/unpkg\.com\// }],
	},
	{
		id: "google-hosted-libraries",
		name: "Google Hosted Libraries",
		website: "https://developers.google.com/speed/libraries",
		category: "CDN",
		icon: "googlelogo",
		signals: [{ resource: /^https:\/\/ajax\.googleapis\.com\/ajax\/libs\// }],
	},
	{
		id: "imgix",
		name: "imgix",
		website: "https://www.imgix.com",
		category: "CDN",
		// a source on imgix, named by its owner. Axeptio's banner loads its own
		// pictures from one on any site it runs on, so that one doesn't count.
		signals: [{ resource: /\/\/(?!axeptio\.)[\w-]+\.imgix\.net\// }],
	},
	{
		id: "cloudinary",
		name: "Cloudinary",
		website: "https://cloudinary.com",
		category: "CDN",
		signals: [
			// a file by the account's cloud name, then how it is served, or its
			// shorter address for images and videos
			{
				resource:
					/\/\/res\.cloudinary\.com\/[\w-]+\/(?:(?:image|video|raw)\/(?:upload|fetch|private)|images|videos)\//,
			},
			// or from a host of the account's own
			{
				resource: /\/\/[\w-]+-res\.cloudinary\.com\/(?:image|video)\/upload\//,
			},
		],
	},
	{
		id: "akamai",
		name: "Akamai",
		website: "https://www.akamai.com",
		category: "CDN",
		signals: [
			{ header: ["server", /^Akamai(?:GHost|NetStorage)/] },
			{ header: ["x-akamai-transformed", /./] },
			{ header: ["x-akamai-request-id", /./] },
			{ header: ["akamai-grn", /./] },
			// the edge that answered, named in its cache status
			{ header: ["x-cache", /\bAkamaiGHost\//] },
		],
	},
	{
		id: "keycdn",
		name: "KeyCDN",
		website: "https://www.keycdn.com",
		category: "CDN",
		signals: [{ header: ["server", /^keycdn/] }],
	},
	{
		id: "bunny-cdn",
		name: "Bunny CDN",
		website: "https://bunny.net/cdn/",
		category: "CDN",
		icon: "bunny-fonts",
		signals: [
			{ header: ["server", /^BunnyCDN/] },
			{ header: ["cdn-pullzone", /^\d+$/] },
		],
	},
	{
		id: "azure-front-door",
		name: "Azure Front Door",
		website: "https://azure.microsoft.com/products/frontdoor",
		category: "CDN",
		icon: "azure",
		signals: [{ header: ["x-azure-ref", /./] }],
	},
	{
		id: "sucuri",
		name: "Sucuri",
		website: "https://sucuri.net",
		category: "CDN",
		// its firewall, which sites put in front of themselves
		signals: [
			{ header: ["server", /^Sucuri\/Cloudproxy/] },
			{ header: ["x-sucuri-id", /./] },
		],
	},
	{
		id: "imperva",
		name: "Imperva",
		website: "https://www.imperva.com",
		category: "CDN",
		signals: [
			{ header: ["x-cdn", /^(?:Imperva|Incapsula)/] },
			{ header: ["x-iinfo", /./] },
		],
	},
	// Web server
	{
		id: "nginx",
		name: "Nginx",
		website: "https://nginx.org",
		category: "Web server",
		signals: [{ header: ["server", /^nginx(?:\/([\d.]+))?/i] }],
	},
	{
		id: "apache",
		name: "Apache HTTP Server",
		website: "https://httpd.apache.org",
		category: "Web server",
		signals: [{ header: ["server", /^Apache(?:\/([\d.]+))?/] }],
	},
	{
		id: "envoy",
		name: "Envoy",
		website: "https://www.envoyproxy.io",
		category: "Web server",
		icon: "envoyproxy",
		signals: [
			{ header: ["server", /^envoy$/i] },
			{ header: ["x-envoy-upstream-service-time", /./] },
		],
	},
	{
		id: "litespeed",
		name: "LiteSpeed",
		website: "https://www.litespeedtech.com",
		category: "Web server",
		signals: [
			// "LiteSpeed", or "LiteSpeed/1.8.3 Open" from OpenLiteSpeed when it
			// shows its version
			{ header: ["server", /^LiteSpeed(?:\/([\d.]+))?/i] },
			// what its LSCache plugins send for a cached page
			{ header: ["x-litespeed-cache", /./] },
		],
	},
	{
		id: "iis",
		name: "IIS",
		website: "https://www.iis.net",
		category: "Web server",
		icon: "microsoft",
		signals: [{ header: ["server", /^Microsoft-IIS(?:\/([\d.]+))?/] }],
	},
	{
		id: "varnish",
		name: "Varnish",
		website: "https://varnish-cache.org",
		category: "Web server",
		// Fastly runs its own fork of Varnish and sends X-Varnish too
		unless: [
			{ header: ["x-fastly-request-id", /./] },
			{
				header: ["x-served-by", /^cache-[a-z0-9-]+(?:, ?cache-[a-z0-9-]+)*$/i],
			},
		],
		signals: [
			// "1.1 <host> (Varnish/6.0)", the Via it adds to each response
			{ header: ["via", /\(Varnish\/([\d.]+)\)/] },
			// "1.1 varnish", the Via of Varnish 4 and later
			{ header: ["via", /(?:^|,\s*)1\.1 varnish(?:,|$)/i] },
			// the id of the request, and of the one that filled the cache
			{ header: ["x-varnish", /^\d+(?: \d+)?$/] },
		],
	},
	// Backend
	{
		id: "supabase",
		name: "Supabase",
		website: "https://supabase.com",
		npm: "@supabase/supabase-js",
		category: "Backend",
		signals: [{ resource: /\.supabase\.co\// }],
	},
	{
		id: "firebase",
		name: "Firebase",
		website: "https://firebase.google.com",
		npm: "firebase",
		category: "Backend",
		signals: [{ resource: /gstatic\.com\/firebasejs|\.firebaseapp\.com\// }],
	},
	{
		id: "pusher",
		name: "Pusher",
		website: "https://pusher.com",
		npm: "pusher-js",
		category: "Backend",
		signals: [
			{ js: "Pusher.VERSION", version: true },
			{ resource: /\/\/js\.pusher\.com\/(\d+\.\d+(?:\.\d+)?)\// },
		],
	},
	// Authentication
	{
		id: "clerk",
		name: "Clerk",
		website: "https://clerk.com",
		category: "Authentication",
		signals: [
			{ js: "Clerk.version", version: true },
			{ resource: /clerk\.[\w.-]+\/npm\/@clerk/ },
		],
	},
	{
		id: "authjs",
		name: "Auth.js",
		website: "https://authjs.dev",
		npm: "@auth/core",
		category: "Authentication",
		// the session its client fetches, at its default base path
		signals: [{ resource: /\/api\/auth\/session(?:\?|$)/ }],
	},
	{
		id: "okta",
		name: "Okta",
		website: "https://www.okta.com",
		category: "Authentication",
		signals: [
			{
				resource:
					/\/\/[\w.-]+\.okta(?:preview|-emea)?\.com\/|global\.oktacdn\.com/,
			},
			{ resource: /okta-sign-in(?:\.min)?\.(?:js|css)/ },
		],
	},
	{
		id: "cognito",
		name: "Amazon Cognito",
		website: "https://aws.amazon.com/cognito",
		icon: "aws",
		category: "Authentication",
		signals: [
			{
				resource:
					/cognito-idp\.[a-z0-9-]+\.amazonaws\.com|\.auth\.[a-z0-9-]+\.amazoncognito\.com/,
			},
		],
	},
	{
		id: "microsoft-entra",
		name: "Microsoft Entra ID",
		website:
			"https://www.microsoft.com/security/business/identity-access/microsoft-entra-id",
		icon: "microsoft",
		category: "Authentication",
		signals: [
			{
				resource:
					/login\.microsoftonline\.com|aadcdn\.msauth\.net|alcdn\.msauth\.net/,
			},
		],
	},
	{
		id: "auth0",
		name: "Auth0",
		website: "https://auth0.com",
		category: "Authentication",
		signals: [
			// a tenant's own domain, which the SDK calls to sign in and refresh
			{ resource: /\/\/[\w.-]+\.auth0\.com\// },
		],
	},
	{
		id: "google-sign-in",
		name: "Sign in with Google",
		website: "https://developers.google.com/identity/gsi/web",
		category: "Authentication",
		icon: "googlesignin",
		signals: [{ resource: /accounts\.google\.com\/gsi\/client/ }],
	},
	{
		id: "apple-sign-in",
		name: "Sign in with Apple",
		website: "https://developer.apple.com/sign-in-with-apple",
		category: "Authentication",
		icon: "apple",
		signals: [{ resource: /appleid\.cdn-apple\.com\/appleauth\// }],
	},
	{
		id: "stytch",
		name: "Stytch",
		website: "https://stytch.com",
		category: "Authentication",
		signals: [
			// its SDK's API, at Stytch's own address or a site's own domain,
			// fetched with the project's public token
			{
				resource:
					/\/\/(?:api|web|elements)\.stytch\.com\/|\/sdk\/v1\/projects\/bootstrap\/public-token-(?:live|test)-/,
			},
		],
	},
	{
		id: "privy",
		name: "Privy",
		website: "https://www.privy.io",
		category: "Authentication",
		// the app's own sign-in service, which its SDK calls and frames
		signals: [{ resource: /\/\/auth\.privy\.io\// }],
	},
	{
		id: "supertokens",
		name: "SuperTokens",
		website: "https://supertokens.com",
		category: "Authentication",
		// the session its frontend SDK keeps on the page
		signals: [
			{ js: "__supertokensSessionRecipe.getAccessTokenPayloadSecurely" },
		],
	},
	// Payments
	{
		id: "stripe",
		name: "Stripe",
		website: "https://stripe.com",
		category: "Payments",
		signals: [{ resource: /js\.stripe\.com/ }],
	},
	{
		id: "paypal",
		name: "PayPal",
		website: "https://developer.paypal.com",
		category: "Payments",
		signals: [
			// the JavaScript SDK and the older checkout.js
			{ resource: /paypal\.com\/sdk\/js|paypalobjects\.com\/api\/checkout/ },
			{ js: "paypal.version", version: true },
			{ dom: "[data-paypal-button], .paypal-buttons" },
		],
	},
	{
		id: "lemon-squeezy",
		name: "Lemon Squeezy",
		website: "https://www.lemonsqueezy.com",
		category: "Payments",
		icon: "lemonsqueezy",
		signals: [
			{
				resource:
					/app\.lemonsqueezy\.com\/js\/lemon\.js|assets\.lemonsqueezy\.com\/lemon\.js/,
			},
			{ js: "LemonSqueezy" },
		],
	},
	{
		id: "paddle",
		name: "Paddle",
		website: "https://www.paddle.com",
		category: "Payments",
		signals: [
			{ resource: /cdn\.paddle\.com\/paddle\// },
			{ js: "Paddle.Checkout" },
		],
	},
	{
		id: "polar",
		name: "Polar",
		website: "https://polar.sh",
		category: "Payments",
		signals: [
			{ resource: /@polar-sh\/checkout|polar\.sh\/.*embed/ },
			{ dom: "[data-polar-checkout]" },
		],
	},
	{
		id: "gumroad",
		name: "Gumroad",
		website: "https://gumroad.com",
		category: "Payments",
		signals: [{ resource: /gumroad\.com\/js\/gumroad/ }],
	},
	{
		id: "braintree",
		name: "Braintree",
		website: "https://www.braintreepayments.com",
		category: "Payments",
		signals: [{ resource: /js\.braintreegateway\.com\// }],
	},
	{
		id: "adyen",
		name: "Adyen",
		website: "https://www.adyen.com",
		category: "Payments",
		signals: [{ resource: /checkoutshopper-[a-z]+\.adyen\.com\// }],
	},
	{
		id: "square",
		name: "Square",
		website: "https://squareup.com",
		category: "Payments",
		signals: [
			{
				resource:
					/web\.squarecdn\.com\/v1\/square\.js|sandbox\.web\.squarecdn\.com/,
			},
		],
	},
	{
		id: "klarna",
		name: "Klarna",
		website: "https://www.klarna.com",
		category: "Payments",
		signals: [{ resource: /js\.klarna\.com\/|x\.klarnacdn\.net\// }],
	},
	{
		id: "affirm",
		name: "Affirm",
		website: "https://www.affirm.com",
		category: "Payments",
		// the script a shop loads to show its pay-over-time offers
		signals: [
			{ resource: /\/\/cdn1(?:-sandbox)?\.affirm\.com\/js\/v2\/affirm\.js/ },
		],
	},
	{
		id: "afterpay",
		name: "Afterpay",
		website: "https://www.afterpay.com",
		category: "Payments",
		signals: [
			// the script a shop loads to show its pay-in-four offers
			{ resource: /\/\/js\.afterpay\.com\/afterpay-[\d.x]+\.js/ },
			{ js: "Afterpay.version", version: true },
		],
	},
	{
		id: "sezzle",
		name: "Sezzle",
		website: "https://sezzle.com",
		category: "Payments",
		signals: [{ resource: /\/\/widget\.sezzle\.com\// }],
	},
	{
		id: "recharge",
		name: "Recharge",
		website: "https://getrecharge.com",
		category: "Payments",
		// the subscription widget a shop loads on its product pages
		signals: [{ resource: /\/\/static\.rechargecdn\.com\// }],
	},
	{
		id: "chargebee",
		name: "Chargebee",
		website: "https://www.chargebee.com",
		category: "Payments",
		signals: [{ resource: /\/\/js\.chargebee\.com\/v2\/chargebee\.js/ }],
	},
	// Analytics
	{
		id: "google-analytics",
		name: "Google Analytics",
		website: "https://marketingplatform.google.com/about/analytics",
		category: "Analytics",
		signals: [
			{
				resource:
					/googletagmanager\.com\/gtag\/js|google-analytics\.com\/(?:analytics|g\/(?:s\/)?collect)|analytics\.google\.com\/g\/collect/,
			},
			// a GA4 hit sent through the site's own domain, by server-side tagging
			{ resource: /\/g\/collect\?v=2&tid=G-/ },
		],
	},
	{
		id: "plausible",
		name: "Plausible",
		website: "https://plausible.io",
		icon: "plausibleanalytics",
		category: "Analytics",
		signals: [{ resource: /plausible\.io\/(?:js|api)/ }],
	},
	{
		id: "umami",
		name: "Umami",
		website: "https://umami.is",
		category: "Analytics",
		signals: [
			{ js: "umami.track" },
			{ resource: /cloud\.umami\.is\/script\.js/ },
		],
	},
	{
		id: "posthog",
		name: "PostHog",
		website: "https://posthog.com",
		category: "Analytics",
		signals: [
			{ js: "posthog.__loaded" },
			{ resource: /\.posthog\.com\/./ },
			// its session recorder, served through the site's own domain
			{ resource: /\/static\/[\d.]+\/posthog-recorder\.js/ },
		],
	},
	{
		id: "vercel-analytics",
		name: "Vercel Analytics",
		website: "https://vercel.com/analytics",
		category: "Analytics",
		icon: "vercel",
		signals: [
			{
				resource:
					/\/_vercel\/insights\/script\.js|va\.vercel-scripts\.com\/v1\/script/,
			},
			// bundled into the site's own code: the queue it sets up, and its mode
			{ js: "va", weight: 50 },
			{ js: "vam", weight: 50 },
		],
	},
	{
		id: "fathom",
		name: "Fathom",
		website: "https://usefathom.com",
		category: "Analytics",
		signals: [{ resource: /cdn\.usefathom\.com\// }],
	},
	{
		id: "cloudflare-web-analytics",
		name: "Cloudflare Web Analytics",
		website: "https://www.cloudflare.com/web-analytics",
		category: "Analytics",
		icon: "cloudflare",
		signals: [{ resource: /static\.cloudflareinsights\.com\/beacon/ }],
	},
	{
		id: "microsoft-clarity",
		name: "Microsoft Clarity",
		website: "https://clarity.microsoft.com",
		category: "Analytics",
		signals: [
			// the tag, then the script it loads, under a folder named for its version
			{ resource: /www\.clarity\.ms\/tag\// },
			{ resource: /scripts\.clarity\.ms\/(\d+\.\d+\.\d+[\w.-]*)\/clarity\.js/ },
		],
	},
	{
		id: "yandex-metrica",
		name: "Yandex Metrica",
		website: "https://metrica.yandex.com",
		category: "Analytics",
		signals: [
			// tag.js, and watch.js before it
			{ resource: /mc\.yandex\.[a-z.]+\/metrika\/(?:tag|watch)\w*\.js/ },
			{ js: "Ya.Metrika2" },
			{ js: "Ya.Metrika" },
		],
	},
	{
		id: "snowplow",
		name: "Snowplow",
		website: "https://snowplow.io",
		category: "Analytics",
		signals: [
			// where its snippet queues the name the tracker answers to
			{ js: "GlobalSnowplowNamespace" },
			// the banner atop sp.js, which sites mostly host themselves
			{
				script: /Web analytics for Snowplow v(\d+\.\d+\.\d+)/,
				label: "Web analytics for Snowplow",
			},
		],
	},
	{
		id: "matomo",
		name: "Matomo",
		website: "https://matomo.org",
		category: "Analytics",
		signals: [
			// the tracker, which still answers to Piwik, its old name
			{ js: "Matomo.getAsyncTrackers" },
			{ js: "Piwik.getAsyncTrackers" },
			{
				script:
					/\/\*!!\s*\*\s*(?:Matomo|Piwik) - free\/libre analytics platform/,
				label: "Matomo - free/libre analytics platform",
			},
			{ resource: /cdn\.matomo\.cloud\// },
			// the queue its snippet fills before the tracker loads, which
			// trackers forked from Piwik use too
			{ js: "_paq", weight: 50 },
		],
	},
	{
		id: "hotjar",
		name: "Hotjar",
		website: "https://www.hotjar.com",
		category: "Analytics",
		signals: [
			// its snippet's settings, then the site's own settings it loads
			{ js: "_hjSettings" },
			{ js: "hjSiteSettings" },
			{ resource: /static\.hotjar\.com\/c\/hotjar-|script\.hotjar\.com\// },
		],
	},
	{
		id: "hubspot-analytics",
		name: "HubSpot Analytics",
		website: "https://www.hubspot.com/products/marketing/analytics",
		category: "Analytics",
		icon: "hubspot",
		signals: [
			// the queue its tracking code reads
			{ js: "_hsq" },
			{
				resource:
					/js\.hs-scripts\.com\/\d+\.js|js\.hs-analytics\.net\/analytics\//,
			},
		],
	},
	{
		id: "mixpanel",
		name: "Mixpanel",
		website: "https://mixpanel.com",
		category: "Analytics",
		signals: [
			// the library writes this once it has loaded over its snippet
			{ js: "mixpanel.__loaded" },
			// its file on the CDN carries its version, as mixpanel-2.83.0.min.js
			{ resource: /cdn\.mxpnl\.com\/libs\/mixpanel-(\d+\.\d+\.\d+)/ },
			{ resource: /cdn\.mxpnl\.com\/libs\/|api-js\.mixpanel\.com\// },
		],
	},
	{
		id: "amplitude",
		name: "Amplitude",
		website: "https://amplitude.com",
		category: "Analytics",
		signals: [
			{
				resource:
					/cdn\.amplitude\.com\/(?:libs|script)\/|\/\/api(?:2|\.eu)?\.amplitude\.com\//,
			},
		],
	},
	{
		id: "heap",
		name: "Heap",
		website: "https://www.heap.io",
		category: "Analytics",
		signals: [
			// the project id its snippet hands the library
			{ js: "heap.appid" },
			{
				resource:
					/cdn\.(?:us\.|eu\.)?heap-api\.com\/|cdn\.heapanalytics\.com\//,
			},
		],
	},
	{
		id: "fullstory",
		name: "FullStory",
		website: "https://www.fullstory.com",
		category: "Analytics",
		signals: [
			// the name its snippet keeps the recorder under
			{ js: "_fs_namespace" },
			{
				resource:
					/edge\.(?:staging\.)?fullstory\.com\/s\/fs\.js|\/\/rs\.(?:staging\.)?fullstory\.com\/rec\//,
			},
		],
	},
	{
		id: "pendo",
		name: "Pendo",
		website: "https://www.pendo.io",
		category: "Analytics",
		signals: [
			{ js: "pendo.VERSION" },
			{ resource: /cdn\.(?:eu\.)?pendo\.io\/agent\/static\// },
		],
	},
	{
		id: "mouseflow",
		name: "Mouseflow",
		website: "https://mouseflow.com",
		category: "Analytics",
		signals: [
			{ js: "mouseflow.version", version: true },
			{ resource: /cdn\.mouseflow\.com\/projects\// },
		],
	},
	{
		id: "crazyegg",
		name: "Crazy Egg",
		website: "https://www.crazyegg.com",
		category: "Analytics",
		signals: [{ resource: /script\.crazyegg\.com\/pages\// }],
	},
	{
		id: "lucky-orange",
		name: "Lucky Orange",
		website: "https://www.luckyorange.com",
		category: "Analytics",
		signals: [
			{
				resource:
					/tools\.luckyorange\.com\/core\/lo\.js|\/\/settings\.luckyorange\.com\//,
			},
		],
	},
	{
		id: "logrocket",
		name: "LogRocket",
		website: "https://logrocket.com",
		category: "Analytics",
		signals: [
			// what its script writes once it has started recording
			{ js: "_lr_loaded" },
			{
				resource:
					/cdn\.(?:logrocket\.io|lr-ingest\.(?:io|com)|lr-in\.com|lr-in-prod\.com|lgrckt-in\.com)\//,
			},
		],
	},
	{
		id: "simple-analytics",
		name: "Simple Analytics",
		website: "https://www.simpleanalytics.com",
		category: "Analytics",
		icon: "simpleanalytics",
		signals: [
			{ js: "sa_loaded" },
			{ resource: /(?:scripts|queue)\.simpleanalyticscdn\.com\// },
		],
	},
	{
		id: "goatcounter",
		name: "GoatCounter",
		website: "https://www.goatcounter.com",
		category: "Analytics",
		signals: [
			{ js: "goatcounter.count" },
			{
				resource: /gc\.zgo\.at\/count(?:\.v\d+)?\.js|\.goatcounter\.com\/count/,
			},
		],
	},
	{
		id: "chartbeat",
		name: "Chartbeat",
		website: "https://chartbeat.com",
		category: "Analytics",
		signals: [
			// the settings its snippet writes for the tracker
			{ js: "_sf_async_config" },
			{ resource: /static\d?\.chartbeat\.com\/js\/|ping\.chartbeat\.net\// },
		],
	},
	{
		id: "statcounter",
		name: "Statcounter",
		website: "https://statcounter.com",
		category: "Analytics",
		signals: [
			// what counter.js defines, which the snippet's settings alone don't
			{ js: "_statcounter" },
			{
				resource:
					/statcounter\.com\/counter\/counter(?:_xhtml)?\.js|\/\/c\.statcounter\.com\//,
			},
		],
	},
	{
		id: "clicky",
		name: "Clicky",
		website: "https://clicky.com",
		category: "Analytics",
		signals: [
			// the site ids its snippet hands the tracker
			{ js: "clicky_site_ids" },
			{ resource: /(?:static|in)\.getclicky\.com\// },
		],
	},
	{
		id: "contentsquare",
		name: "Contentsquare",
		website: "https://contentsquare.com",
		category: "Analytics",
		signals: [
			// the tag's settings and its queue
			{ js: "CS_CONF" },
			{ js: "_uxa" },
			{ resource: /t\.contentsquare\.net\// },
		],
	},
	{
		id: "rudderstack",
		name: "RudderStack",
		website: "https://www.rudderstack.com",
		category: "Analytics",
		signals: [
			{ js: "RudderStackGlobals" },
			{
				resource: /cdn\.rudderlabs\.com\/|api\.rudderstack\.com\/sourceConfig/,
			},
		],
	},
	{
		id: "parsely",
		name: "Parse.ly",
		website: "https://www.parse.ly",
		category: "Analytics",
		signals: [
			{ js: "PARSELY.version", version: true },
			{ resource: /cdn\.parsely\.com\/keys\/|\/\/p1\.parsely\.com\// },
		],
	},
	{
		id: "comscore",
		name: "Comscore",
		website: "https://www.comscore.com",
		category: "Analytics",
		signals: [
			{ resource: /\/\/sb\.scorecardresearch\.com\/(?:cs\/\d+\/)?beacon\.js/ },
			// the beacon it sends, with the publisher's id as c2
			{ resource: /\/\/sb\.scorecardresearch\.com\/b2?\?c1=\d+&c2=\d+/ },
		],
	},
	{
		id: "marketo",
		name: "Marketo",
		website: "https://business.adobe.com/products/marketo.html",
		icon: "adobe",
		category: "Analytics",
		signals: [
			// Munchkin, its visit tracker, and the visits it reports
			{ resource: /\/\/munchkin\.marketo\.net\/|\.mktoresp\.com\/webevents\// },
			{ js: "Munchkin.init" },
		],
	},
	{
		id: "northbeam",
		name: "Northbeam",
		website: "https://www.northbeam.io",
		category: "Analytics",
		signals: [{ resource: /\/\/j\.northbeam\.io\// }],
	},
	{
		id: "segment",
		name: "Segment",
		website: "https://segment.com",
		category: "Analytics",
		// analytics.js, and the settings it fetches for its source
		signals: [
			{
				resource: /\/\/cdn\.segment\.com\/(?:analytics\.js\/v1|v1\/projects)\//,
			},
		],
	},
	{
		id: "quantcast",
		name: "Quantcast",
		website: "https://www.quantcast.com",
		category: "Analytics",
		// its own measurement tag; the pixels ad auctions call are not evidence
		signals: [{ resource: /\/\/(?:secure|edge)\.quantserve\.com\/quant\.js/ }],
	},
	{
		id: "pardot",
		name: "Pardot",
		website: "https://www.salesforce.com/marketing/b2b-automation/",
		category: "Analytics",
		icon: "salesforce",
		// Account Engagement's visit tracker, and the account it reports to
		signals: [
			{ resource: /\/\/pi\.pardot\.com\/pd\.js/ },
			{ js: "piAId", value: /^\d+$/ },
		],
	},
	{
		id: "6sense",
		name: "6sense",
		website: "https://6sense.com",
		category: "Analytics",
		// the tag that names the company behind a visit
		signals: [{ resource: /\/\/j\.6sc\.co\/j\/[\w-]+\.js/ }],
	},
	{
		id: "demandbase",
		name: "Demandbase",
		website: "https://www.demandbase.com",
		category: "Analytics",
		signals: [
			{ resource: /\/\/(?:tag|scripts)\.demandbase\.com\/[\w/]+\.min\.js/ },
		],
	},
	{
		id: "zoominfo",
		name: "ZoomInfo",
		website: "https://www.zoominfo.com",
		category: "Analytics",
		signals: [
			{
				resource:
					/\/\/js\.zi-scripts\.com\/zi-tag\.js|\/\/ws\.zoominfo\.com\/pixel\//,
			},
		],
	},
	{
		id: "clearbit",
		name: "Clearbit",
		website: "https://clearbit.com",
		category: "Analytics",
		signals: [
			{
				resource:
					/\/\/tag\.clearbitscripts\.com\/v1\/|\/\/reveal\.clearbit\.com\/v1\/companies\/reveal/,
			},
		],
	},
	{
		id: "leadfeeder",
		name: "Leadfeeder",
		website: "https://www.leadfeeder.com",
		category: "Analytics",
		signals: [{ resource: /\/\/sc\.lfeeder\.com\/lftracker_v1_/ }],
	},
	{
		id: "rb2b",
		name: "RB2B",
		website: "https://www.rb2b.com",
		category: "Analytics",
		// served from its own bucket, under the site's account
		signals: [{ resource: /\/b2bjsstore\/b\/\w+\/reb2b\.js/ }],
	},
	{
		id: "warmly",
		name: "Warmly",
		website: "https://www.warmly.ai",
		category: "Analytics",
		signals: [{ resource: /\/\/opps-widget\.getwarmly\.com\/warmly\.js/ }],
	},
	{
		id: "adobe-analytics",
		name: "Adobe Analytics",
		website: "https://business.adobe.com/products/adobe-analytics.html",
		category: "Analytics",
		icon: "adobe",
		signals: [
			// AppMeasurement, and the hits it sends to the site's report suite
			{ js: "s_c_il" },
			{ resource: /\/b\/ss\/[\w,-]+\/\d+\/JS-(\d+\.\d+\.\d+)[\w-]*\// },
		],
	},
	{
		id: "quantum-metric",
		name: "Quantum Metric",
		website: "https://www.quantummetric.com",
		category: "Analytics",
		signals: [
			{
				resource:
					/\/\/cdn\.quantummetric\.com\/(?:qscripts|network-interceptor)\//,
			},
			{ js: "QuantumMetricAPI" },
		],
	},
	{
		id: "decibel",
		name: "Decibel",
		website: "https://www.medallia.com/platform/digital-experience-analytics/",
		category: "Analytics",
		icon: "medallia",
		// Medallia's experience analytics, still served from Decibel's own CDN
		signals: [
			{ resource: /\/\/(?:cdn|collection)\.decibelinsight\.net\/i\/\d+\// },
		],
	},
	{
		id: "cxense",
		name: "Cxense",
		website: "https://piano.io/product/dmp/",
		category: "Analytics",
		// Piano's audience data platform, still served from Cxense's own CDN
		icon: "piano",
		signals: [
			{ resource: /\/\/cdn\.cxense\.com\/cx(?:\.cce)?\.js/ },
			{ js: "cX.callQueue" },
		],
	},
	{
		id: "mparticle",
		name: "mParticle",
		website: "https://www.mparticle.com",
		category: "Analytics",
		signals: [
			{
				resource:
					/\/\/jssdkcdns?\.mparticle\.com\/js\/v2\/[\w-]+\/mparticle\.js/,
			},
			{ js: "mParticle.Identity" },
		],
	},
	{
		id: "nielsen",
		name: "Nielsen",
		website: "https://www.nielsen.com",
		category: "Analytics",
		// the Digital Content Ratings SDK and the site's own config for it
		signals: [
			{
				resource:
					/\/\/cdn-gl\.imrworldwide\.com\/(?:conf\/[\w-]+\.js|novms\/js\/\d+\/nlsSDK\d+\.bundle\.min\.js)/,
			},
			{ js: "NOLBUNDLE" },
		],
	},
	{
		id: "treasure-data",
		name: "Treasure Data",
		website: "https://www.treasuredata.com",
		category: "Analytics",
		signals: [
			{ resource: /\/\/cdn\.treasuredata\.com\/sdk\// },
			{ resource: /\.records\.in\.treasuredata\.com\// },
		],
	},
	{
		id: "naver-analytics",
		name: "Naver Analytics",
		website: "https://analytics.naver.com",
		category: "Analytics",
		signals: [{ resource: /\/\/wcs\.naver\.net\/wcslog\.js/ }],
	},
	// A/B testing
	{
		id: "optimizely",
		name: "Optimizely",
		website: "https://www.optimizely.com",
		category: "A/B testing",
		signals: [
			// the snippet for the site's project, named for its number
			{ resource: /cdn\.optimizely\.com\/js\/\d+\.js/ },
			{ js: "optimizely.initialized" },
		],
	},
	{
		id: "vwo",
		name: "VWO",
		website: "https://vwo.com",
		category: "A/B testing",
		signals: [
			// the account id its snippet sets
			{ js: "_vwo_acc_id" },
			{ resource: /dev\.visualwebsiteoptimizer\.com\// },
		],
	},
	{
		id: "growthbook",
		name: "GrowthBook",
		website: "https://www.growthbook.io",
		category: "A/B testing",
		signals: [
			// the client its script-tag bundle makes, with the SDK's version
			{ js: "_growthbook.version", version: true },
			{ resource: /@growthbook\/growthbook\/dist\/bundles\/auto/ },
		],
	},
	{
		id: "intelligems",
		name: "Intelligems",
		website: "https://www.intelligems.io",
		category: "A/B testing",
		signals: [{ resource: /\/\/(?:cdn|api)\.intelligems\.io\// }],
	},
	{
		id: "visually",
		name: "Visually",
		website: "https://visually.io",
		category: "A/B testing",
		signals: [
			{ resource: /\/\/assets\.visually\.io\/|\/\/live\.visually-io\.com\// },
		],
	},
	{
		id: "adobe-target",
		name: "Adobe Target",
		website: "https://business.adobe.com/products/target/adobe-target.html",
		category: "A/B testing",
		icon: "adobe",
		signals: [
			// at.js, and the offers it asks the site's Target account for
			{ js: "adobe.target.VERSION", version: true },
			{ resource: /\/\/[\w-]+\.tt\.omtrdc\.net\/rest\/v1\/delivery/ },
		],
	},
	{
		id: "dynamic-yield",
		name: "Dynamic Yield",
		website: "https://www.dynamicyield.com",
		category: "A/B testing",
		signals: [
			{
				resource:
					/\/\/cdn(?:-eu)?\.dynamicyield\.com\/api\/\d+\/api_(?:dynamic|static)\.js/,
			},
			{ js: "DY.recommendationContext" },
		],
	},
	{
		id: "salesforce-personalization",
		name: "Salesforce Personalization",
		website: "https://www.salesforce.com/marketing/personalization/",
		category: "A/B testing",
		icon: "salesforce",
		// Marketing Cloud Personalization, once Evergage, and its beacon
		signals: [
			{ resource: /\/\/cdn\.evgnet\.com\/beacon\// },
			{ js: "SalesforceInteractions.init" },
		],
	},
	{
		id: "statsig",
		name: "Statsig",
		website: "https://statsig.com",
		category: "A/B testing",
		// the global its client registers itself on
		signals: [{ js: "__STATSIG__" }],
	},
	{
		id: "ab-tasty",
		name: "AB Tasty",
		website: "https://www.abtasty.com",
		category: "A/B testing",
		signals: [{ resource: /\/\/try\.abtasty\.com\/\w+/ }, { js: "ABTasty" }],
	},
	{
		id: "intellimize",
		name: "Intellimize",
		website: "https://www.intellimize.com",
		category: "A/B testing",
		signals: [{ resource: /\/\/cdn\.intellimize\.co\/snippet\// }],
	},
	// Monitoring
	{
		id: "sentry",
		name: "Sentry",
		website: "https://sentry.io",
		category: "Monitoring",
		signals: [
			{ js: "__SENTRY__" },
			{ resource: /browser\.sentry-cdn\.com|\.ingest\.(?:\w+\.)?sentry\.io/ },
		],
	},
	{
		id: "vercel-speed-insights",
		name: "Vercel Speed Insights",
		website: "https://vercel.com/docs/speed-insights",
		category: "Monitoring",
		icon: "vercel",
		signals: [
			{
				resource:
					/\/_vercel\/speed-insights\/script\.js|va\.vercel-scripts\.com\/v1\/speed-insights/,
			},
		],
	},
	{
		id: "datadog-rum",
		name: "Datadog RUM",
		website: "https://www.datadoghq.com/product/real-user-monitoring",
		category: "Monitoring",
		icon: "datadog",
		signals: [
			{ js: "DD_RUM.version", version: true },
			{ resource: /datadoghq-browser-agent\.com|browser-intake-datadoghq/ },
		],
	},
	{
		id: "new-relic",
		name: "New Relic",
		website: "https://newrelic.com/platform/browser-monitoring",
		category: "Monitoring",
		icon: "newrelic",
		signals: [
			// the agent and its loader both keep their state here
			{ js: "NREUM" },
			// the agent's own files carry its version, as nr-spa-1.324.1.min.js
			{
				resource:
					/js-agent\.newrelic\.com\/nr-[a-z-]*?(\d+\.\d+\.\d+)(?:\.min)?\.js/,
			},
			{
				resource:
					/js-agent\.newrelic\.com\/|\/\/bam(?:-cell)?\.(?:eu01\.)?nr-data\.net\//,
			},
		],
	},
	{
		id: "trackjs",
		name: "TrackJS",
		website: "https://trackjs.com",
		category: "Monitoring",
		signals: [
			{ js: "TrackJS.version", version: true },
			{ resource: /cdn\.trackjs\.com\/agent\/|usage\.trackjs\.com\// },
		],
	},
	{
		id: "raygun",
		name: "Raygun",
		website: "https://raygun.com",
		category: "Monitoring",
		signals: [
			// the function its snippet queues calls through
			{ js: "rg4js" },
			{ resource: /cdn\.raygun\.io\/raygun4js\// },
		],
	},
	{
		id: "honeybadger",
		name: "Honeybadger",
		website: "https://www.honeybadger.io",
		category: "Monitoring",
		signals: [
			{ js: "Honeybadger.notify" },
			{ resource: /js\.honeybadger\.io\// },
		],
	},
	{
		id: "dynatrace",
		name: "Dynatrace",
		website: "https://www.dynatrace.com",
		category: "Monitoring",
		signals: [
			// the API its real user monitoring agent gives the page
			{ js: "dtrum.enable" },
			// the agent, which it serves from the site's own address
			{ resource: /\/ruxitagentjs_[\w-]+\.js/ },
		],
	},
	{
		id: "speedcurve",
		name: "SpeedCurve",
		website: "https://www.speedcurve.com",
		category: "Monitoring",
		signals: [
			// the error queue its snippet sets up for lux.js
			{ js: "LUX_ae" },
			{ resource: /cdn(?:-dev)?\.speedcurve\.com\/js\/lux\.js/ },
		],
	},
	{
		id: "grafana-faro",
		name: "Grafana Faro",
		website: "https://grafana.com/oss/faro",
		category: "Monitoring",
		icon: "grafana",
		signals: [
			{ js: "faro.api" },
			{ resource: /faro-collector-[\w-]+\.grafana\.net\// },
		],
	},
	{
		id: "openreplay",
		name: "OpenReplay",
		website: "https://openreplay.com",
		category: "Monitoring",
		signals: [
			{ js: "__OPENREPLAY__" },
			{ resource: /static\.openreplay\.com\/|api\.openreplay\.com\/ingest\// },
		],
	},
	{
		id: "elastic-apm",
		name: "Elastic APM",
		website:
			"https://www.elastic.co/observability/application-performance-monitoring",
		category: "Monitoring",
		icon: "elastic",
		signals: [
			{ js: "elasticApm.serviceFactory" },
			{ resource: /elastic-apm-rum(?:\.umd)?(?:\.min)?\.js/ },
		],
	},
	{
		id: "akamai-mpulse",
		name: "Akamai mPulse",
		website: "https://www.akamai.com/products/mpulse-real-user-monitoring",
		category: "Monitoring",
		icon: "akamai",
		// Boomerang, the timing script it loads with the site's key
		implies: ["boomerang"],
		signals: [{ resource: /\/\/s\.go-mpulse\.net\/boomerang\// }],
	},
	{
		id: "appdynamics",
		name: "AppDynamics",
		website: "https://www.splunk.com/en_us/appdynamics-joins-splunk.html",
		category: "Monitoring",
		icon: "splunk",
		// the settings its browser agent reads, and the agent itself
		signals: [
			{ js: "adrum-config.appKey" },
			{ resource: /\/\/cdn\.appdynamics\.com\/adrum\/adrum-(\d+\.\d+\.\d+)/ },
		],
	},
	{
		id: "boomerang",
		name: "Boomerang",
		website: "https://akamai.github.io/boomerang/",
		category: "Monitoring",
		icon: "akamai",
		signals: [{ js: "BOOMR.version", version: true }],
	},
	// Ads & tags
	{
		id: "google-tag-manager",
		name: "Google Tag Manager",
		website: "https://tagmanager.google.com",
		category: "Ads & tags",
		icon: "googletagmanager",
		signals: [
			{ resource: /googletagmanager\.com\/gtm\.js/ },
			{ js: "google_tag_manager" },
		],
	},
	{
		id: "adobe-launch",
		name: "Adobe Launch",
		website:
			"https://experienceleague.adobe.com/en/docs/experience-platform/tags/home",
		category: "Ads & tags",
		icon: "adobe",
		signals: [
			{ js: "_satellite.buildInfo.turbineVersion" },
			{ resource: /assets\.adobedtm\.com\// },
		],
	},
	{
		id: "buysellads",
		name: "BuySellAds",
		website: "https://www.buysellads.com",
		category: "Ads & tags",
		signals: [{ resource: /srv\.buysellads\.com|cdn\.carbonads\.com/ }],
	},
	{
		id: "google-publisher-tag",
		name: "Google Publisher Tag",
		website: "https://developers.google.com/publisher-tag",
		category: "Ads & tags",
		icon: "googlelogo",
		signals: [
			{
				resource:
					/securepubads\.g\.doubleclick\.net\/tag\/js\/gpt\.js|googletagservices\.com\/tag\/js\/gpt\.js/,
			},
			{ js: "googletag.apiReady" },
		],
	},
	{
		id: "prebid",
		name: "Prebid.js",
		website: "https://prebid.org",
		category: "Ads & tags",
		signals: [{ js: "pbjs.version", version: true }],
	},
	{
		id: "amazon-ads",
		name: "Amazon Ads",
		website: "https://advertising.amazon.com",
		category: "Ads & tags",
		signals: [{ resource: /c\.amazon-adsystem\.com\// }],
	},
	{
		id: "facebook-pixel",
		name: "Facebook Pixel",
		website: "https://www.facebook.com/business/tools/meta-pixel",
		category: "Ads & tags",
		icon: "meta",
		signals: [
			// fbevents.js writes its version over the snippet's 2.0
			{ js: "fbq.version", version: true },
			{
				resource:
					/connect\.facebook\.net\/[\w-]+\/fbevents\.js|connect\.facebook\.net\/signals\/config\//,
			},
		],
	},
	{
		id: "tiktok-pixel",
		name: "TikTok Pixel",
		website: "https://ads.tiktok.com/help/article/tiktok-pixel",
		category: "Ads & tags",
		icon: "tiktok",
		signals: [
			// the name its snippet keeps the queue under, which events.js reads
			{ js: "TiktokAnalyticsObject" },
			{ resource: /analytics\.tiktok\.com\/i18n\/pixel\// },
		],
	},
	{
		id: "linkedin-insight",
		name: "LinkedIn Insight Tag",
		website: "https://business.linkedin.com/marketing-solutions/insight-tag",
		category: "Ads & tags",
		icon: "linkedin",
		signals: [
			// the partner ids its snippet pushes for insight.min.js to read
			{ js: "_linkedin_data_partner_ids" },
			{ resource: /snap\.licdn\.com\/li\.lms-analytics\/insight/ },
		],
	},
	{
		id: "taboola",
		name: "Taboola",
		website: "https://www.taboola.com",
		category: "Ads & tags",
		// its widget's loader, named after the publisher, or its pixel. Ad
		// auctions also call Taboola's bidders and syncs from any site, so
		// those don't count.
		signals: [
			{
				resource:
					/\/\/cdn\.taboola\.com\/libtrc\/(?:[\w-]+\/loader\.js|unip\/\d+\/tfa\.js)/,
			},
		],
	},
	{
		id: "criteo",
		name: "Criteo",
		website: "https://www.criteo.com",
		category: "Ads & tags",
		// its OneTag, and the queue it reads; its syncs come with any ad auction
		signals: [
			{
				resource:
					/\/\/(?:static\.criteo\.net|dynamic\.criteo\.com)\/js\/ld\/ld\.js/,
			},
			{ js: "criteo_q" },
		],
	},
	{
		id: "microsoft-ads",
		name: "Microsoft Advertising",
		website: "https://ads.microsoft.com",
		category: "Ads & tags",
		icon: "bing",
		// its UET tag, and the queue the tag reads
		signals: [
			{ resource: /\/\/bat\.bing\.(?:com|net)\/bat\.js/ },
			{ js: "uetq" },
		],
	},
	{
		id: "google-ads",
		name: "Google Ads",
		website: "https://ads.google.com",
		category: "Ads & tags",
		// the conversion it records, by the account's id
		signals: [
			{
				resource:
					/\/\/googleads\.g\.doubleclick\.net\/pagead\/viewthroughconversion\/\d+\//,
			},
		],
	},
	{
		id: "pinterest-tag",
		name: "Pinterest Tag",
		website:
			"https://help.pinterest.com/en/business/article/track-conversions-with-pinterest-tag",
		category: "Ads & tags",
		icon: "pinterest",
		signals: [
			{ resource: /\/\/s\.pinimg\.com\/ct\/core\.js/ },
			{ js: "pintrk" },
		],
	},
	{
		id: "snap-pixel",
		name: "Snap Pixel",
		website: "https://businesshelp.snapchat.com/s/article/snap-pixel-about",
		category: "Ads & tags",
		icon: "snapchat",
		signals: [
			{ resource: /\/\/sc-static\.net\/scevent\.min\.js/ },
			{ js: "snaptr" },
		],
	},
	{
		id: "reddit-pixel",
		name: "Reddit Pixel",
		website: "https://business.reddithelp.com/s/article/reddit-pixel",
		category: "Ads & tags",
		icon: "reddit",
		signals: [
			{ resource: /\/\/www\.redditstatic\.com\/ads\/pixel\.js/ },
			// a short name alone
			{ js: "rdt", weight: 50 },
		],
	},
	{
		id: "permutive",
		name: "Permutive",
		website: "https://permutive.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/[\w-]+(?:\.edge)?\.permutive\.app\// }],
	},
	{
		id: "impact",
		name: "impact.com",
		website: "https://impact.com",
		category: "Ads & tags",
		// its affiliate tag, named after the account
		signals: [{ resource: /\/\/d\.impactradius-event\.com\/A[\w-]+\.js/ }],
	},
	{
		id: "elevar",
		name: "Elevar",
		website: "https://docs.getelevar.com",
		category: "Ads & tags",
		signals: [
			// its tag suite for Shopify, with the version in the path
			{
				resource:
					/\/\/shopify-gtm-suite\.getelevar\.com\/(?:getelevar\/(\d+(?:\.\d+)+)\/|configs\/)/,
			},
			{ js: "ElevarDataLayer" },
		],
	},
	{
		id: "shopmy",
		name: "ShopMy",
		website: "https://shopmy.us",
		category: "Ads & tags",
		// the click tracker a shop loads for creators' affiliate links
		signals: [{ resource: /\/\/static\.shopmy\.us\/Affiliates\// }],
	},
	{
		id: "tealium",
		name: "Tealium",
		website: "https://tealium.com",
		category: "Ads & tags",
		signals: [
			// utag.js, from the site's account on Tealium's CDN
			{ resource: /\/\/tags\.tiqcdn\.com\/utag\// },
			{ js: "utag.cfg.v" },
		],
	},
	{
		id: "x-pixel",
		name: "X Pixel",
		website:
			"https://business.x.com/en/help/campaign-measurement-and-analytics/conversion-tracking-for-websites",
		category: "Ads & tags",
		icon: "x",
		signals: [{ resource: /\/\/static\.ads-twitter\.com\/uwt\.js/ }],
	},
	{
		id: "outbrain",
		name: "Outbrain",
		website: "https://www.outbrain.com",
		category: "Ads & tags",
		// its own widget loader; the syncs ad auctions call are not evidence
		signals: [
			{ resource: /\/\/widgets\.outbrain\.com\/outbrain\.js/ },
			{ js: "OBR.extern" },
		],
	},
	{
		id: "g2",
		name: "G2",
		website: "https://www.g2.com",
		category: "Ads & tags",
		// the tag that credits a visit to a G2 listing
		signals: [
			{
				resource:
					/\/\/tracking(?:-api)?\.g2(?:crowd)?\.com\/attribution_tracking\/conversions\//,
			},
		],
	},
	{
		id: "capterra",
		name: "Capterra",
		website: "https://www.capterra.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/tr\.capterra\.com\/static\/wp\.js/ }],
	},
	{
		id: "ensighten",
		name: "Ensighten",
		website: "https://www.ensighten.com",
		category: "Ads & tags",
		signals: [
			// the bootstrap the site's account serves, and the global it sets
			{
				resource:
					/\/\/nexus\.ensighten\.com\/[\w-]+\/[\w-]+\/(?:Bootstrap\.js|serverComponent\.php)/,
			},
			{ js: "Bootstrapper.ensightenOptions" },
		],
	},
	{
		id: "doubleverify",
		name: "DoubleVerify",
		website: "https://doubleverify.com",
		category: "Ads & tags",
		// the publisher tag, under the site's own account and campaign
		signals: [
			{ resource: /\/\/pub\.doubleverify\.com\/dvtag\/\d+\/\w+\/pub\.js/ },
		],
	},
	{
		id: "integral-ad-science",
		name: "Integral Ad Science",
		website: "https://integralads.com",
		category: "Ads & tags",
		signals: [
			{ resource: /\/\/static\.adsafeprotected\.com\/iasPET\.\d+\.js/ },
			{ js: "__iasPET.queue" },
		],
	},
	{
		id: "confiant",
		name: "Confiant",
		website: "https://www.confiant.com",
		category: "Ads & tags",
		signals: [
			{
				resource:
					/\/\/cdn\.confiant-integrations\.net\/[\w-]+\/[\w-]+\/config\.js/,
			},
		],
	},
	{
		id: "liveramp",
		name: "LiveRamp",
		website: "https://liveramp.com",
		category: "Ads & tags",
		// Authenticated Traffic Solution, loaded from the site's own wrapper
		signals: [
			{
				resource:
					/\/\/(?:launchpad|ats)-wrapper\.privacymanager\.io\/(?:ats-modules\/)?[\w-]+\/(?:launchpad-liveramp|ats)\.js/,
			},
			{ resource: /\/\/ats\.rlcdn\.com\/ats\.js/ },
		],
	},
	{
		id: "magnite",
		name: "Magnite",
		website: "https://www.magnite.com",
		category: "Ads & tags",
		// Demand Manager, the Prebid build Magnite hosts for each publisher.
		// Its bidder calls come from any auction, so they are not read.
		signals: [
			{ resource: /\/\/micro\.rubiconproject\.com\/prebid\/dynamic\/\d+\.js/ },
		],
	},
	{
		id: "blockthrough",
		name: "Blockthrough",
		website: "https://blockthrough.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/btloader\.com\/tag\?/ }],
	},
	{
		id: "ad-lightning",
		name: "Ad Lightning",
		website: "https://www.adlightning.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/tagan\.adlightning\.com\/[\w-]+\/op\.js/ }],
	},
	{
		id: "raptive",
		name: "Raptive",
		website: "https://raptive.com",
		category: "Ads & tags",
		// once AdThrive, and still served from its address
		signals: [
			{ resource: /\/\/ads\.adthrive\.com\/sites\/[0-9a-f]{24}\/ads\.min\.js/ },
			{ js: "adthriveCLS" },
		],
	},
	{
		id: "mediavine",
		name: "Mediavine",
		website: "https://www.mediavine.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/scripts\.mediavine\.com\/tags\/[\w-]+\.js/ }],
	},
	{
		id: "ezoic",
		name: "Ezoic",
		website: "https://www.ezoic.com",
		category: "Ads & tags",
		signals: [
			{ resource: /\/\/(?:www\.)?ezojs\.com\/ezoic\/sa\.min\.js/ },
			{ js: "ezstandalone" },
		],
	},
	{
		id: "freestar",
		name: "Freestar",
		website: "https://freestar.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/a\.pub\.network\/[\w-]+\/pubfig\.min\.js/ }],
	},
	{
		id: "openai-ads",
		name: "OpenAI Ads",
		website: "https://openai.com",
		category: "Ads & tags",
		// its measurement pixel's script
		signals: [{ resource: /\/\/bzrcdn\.openai\.com\/sdk\/oaiq/ }],
	},
	{
		id: "the-trade-desk",
		name: "The Trade Desk",
		website: "https://www.thetradedesk.com",
		category: "Ads & tags",
		// its universal pixel, which a site loads itself; a bid in an auction
		// doesn't count
		signals: [{ resource: /\/\/js\.adsrvr\.org\/up_loader\./ }],
	},
	{
		id: "campaign-manager-360",
		name: "Campaign Manager 360",
		website: "https://marketingplatform.google.com/about/campaign-manager-360/",
		category: "Ads & tags",
		// a Floodlight activity, its conversion tag
		signals: [
			{
				resource:
					/\.fls\.doubleclick\.net\/activityi?;|\/\/ad\.doubleclick\.net\/activity;src=/,
			},
			// the Google tag loaded for a Floodlight configuration, DC-<id>
			{ resource: /googletagmanager\.com\/gtag\/js\?id=DC-\d+/ },
		],
	},
	{
		id: "rakuten-advertising",
		name: "Rakuten Advertising",
		website: "https://rakutenadvertising.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/tag\.rmp\.rakuten\.com\/\d+\.ct\.js/ }],
	},
	{
		id: "33across",
		name: "33Across",
		website: "https://www.33across.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/cdn-ima\.33across\.com\/ima\.js/ }],
	},
	{
		id: "concert",
		name: "Concert",
		website: "https://concert.io",
		category: "Ads & tags",
		signals: [{ resource: /\/\/cdn\.concert\.io\/lib\// }],
	},
	{
		id: "rokt",
		name: "Rokt",
		website: "https://www.rokt.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/apps\.rokt\.com\/\w/ }],
	},
	{
		id: "skimlinks",
		name: "Skimlinks",
		website: "https://skimlinks.com",
		category: "Ads & tags",
		signals: [
			{ resource: /\/\/s\.skimresources\.com\/js\/\w+\.skimlinks\.js/ },
			{ js: "skimlinksAPI" },
		],
	},
	{
		id: "firstpromoter",
		name: "FirstPromoter",
		website: "https://firstpromoter.com",
		category: "Ads & tags",
		signals: [{ resource: /\/\/cdn\.firstpromoter\.com\/fpr\.js/ }],
	},
	{
		id: "partnerstack",
		name: "PartnerStack",
		website: "https://partnerstack.com",
		category: "Ads & tags",
		// its snippet still carries the name it had before, Growsumo
		signals: [
			{ resource: /\/\/snippet\.growsumo\.com\/growsumo/ },
			{ js: "growsumo" },
		],
	},
	{
		id: "stackadapt",
		name: "StackAdapt",
		website: "https://www.stackadapt.com",
		category: "Ads & tags",
		signals: [
			{ resource: /\/\/tags\.srv\.stackadapt\.com\/(?:events|saq_pxl)\.js/ },
		],
	},
	{
		id: "cloudflare-zaraz",
		name: "Cloudflare Zaraz",
		website: "https://www.cloudflare.com/application-services/products/zaraz/",
		category: "Ads & tags",
		icon: "cloudflare",
		signals: [{ resource: /\/cdn-cgi\/zaraz\// }, { js: "zarazData" }],
	},
	// Paywall
	{
		id: "piano",
		name: "Piano",
		website: "https://piano.io",
		category: "Paywall",
		// Composer, once Tinypass, which some sites serve from their own address
		signals: [
			{ resource: /\/\/(?:cdn|experience)\.tinypass\.com\// },
			{ resource: /\/api\/tinypass\.min\.js/ },
			{ resource: /\/\/[\w-]+\.piano\.io\/xbuilder\/experience\// },
		],
	},
	{
		id: "zephr",
		name: "Zephr",
		website: "https://www.zuora.com/products/zephr/",
		category: "Paywall",
		icon: "zuora",
		signals: [
			{ resource: /\/\/assets\.zephr\.com\/zephr-browser\/(\d+\.\d+\.\d+)\// },
			{ js: "zephrBrowser" },
		],
	},
	{
		id: "poool",
		name: "Poool",
		website: "https://www.poool.fr",
		category: "Paywall",
		signals: [
			{ resource: /\/\/assets\.poool\.fr\/(?:access|engage|audit)\.min\.js/ },
		],
	},
	// Search engine
	{
		id: "algolia",
		name: "Algolia",
		website: "https://www.algolia.com",
		category: "Search engine",
		signals: [{ resource: /\.algolia(?:net)?\.(?:com|net)\// }],
	},
	{
		id: "docsearch",
		name: "Algolia DocSearch",
		website: "https://docsearch.algolia.com",
		npm: "@docsearch/js",
		category: "Search engine",
		icon: "algolia",
		implies: ["algolia"],
		// Typesense's copy of DocSearch keeps its class names and variables
		unless: [
			{ script: /["'`]X-TYPESENSE-API-KEY["'`]/ },
			{ resource: /\.typesense\.net\// },
		],
		signals: [
			{ dom: ".DocSearch-Button, .DocSearch" },
			{ css: /--docsearch-/ },
		],
	},
	{
		id: "orama",
		name: "Orama",
		website: "https://orama.com",
		npm: "@orama/orama",
		category: "Search engine",
		signals: [
			// Orama Cloud, which its search box asks as you type
			{ resource: /\/\/(?:collections\.orama\.com|cloud\.orama\.run)\// },
			{ dom: "orama-search-box, orama-chat-box" },
			// the address its cloud client is built with, and an error only
			// the open-source engine carries, for search run in the browser
			{ script: /["'`]https:\/\/collections\.orama\.com["'`]/ },
			{
				script: /As of version 1\.0\.0 @orama\/orama does\s+not\s+ship/,
				label: "Orama's stemmer error",
			},
		],
	},
	{
		id: "meilisearch",
		name: "Meilisearch",
		website: "https://www.meilisearch.com",
		category: "Search engine",
		signals: [
			// Meilisearch Cloud, and its clients from a CDN
			{ resource: /\.meilisearch\.io\// },
			{
				resource:
					/\/npm\/(?:meilisearch|@meilisearch\/[\w-]+|docs-searchbar\.js)(?:@[^/]+)?\//,
			},
			// the header its JavaScript client names itself in
			{ script: /["'`]X-Meilisearch-Client["'`]/ },
		],
	},
	{
		id: "typesense",
		name: "Typesense",
		website: "https://typesense.org",
		category: "Search engine",
		signals: [
			// Typesense Cloud, and the key a search sends in its address
			{ resource: /\.typesense\.net\// },
			{ resource: /[?&]x-typesense-api-key=/i },
			{
				resource:
					/\/npm\/(?:typesense|typesense-instantsearch-adapter|typesense-docsearch[\w.-]*)(?:@[^/]+)?\//,
			},
			// the header its JavaScript client sends the key in
			{ script: /["'`]X-TYPESENSE-API-KEY["'`]/ },
		],
	},
	{
		id: "doofinder",
		name: "Doofinder",
		website: "https://www.doofinder.com",
		category: "Search engine",
		signals: [
			{ resource: /\/\/cdn\.doofinder\.com\/apps\/loader\// },
			// the store's settings, from the region that serves it
			{ resource: /\/\/\w+-config\.doofinder\.com\// },
			{ js: "doofinderApp" },
		],
	},
	{
		id: "coveo",
		name: "Coveo",
		website: "https://www.coveo.com",
		category: "Search engine",
		// its search components and their themes
		signals: [
			{
				resource:
					/\/\/static\.cloud\.coveo\.com\/(?:atomic|headless|searchui|relay)\//,
			},
		],
	},
	{
		id: "klevu",
		name: "Klevu",
		website: "https://www.klevu.com",
		category: "Search engine",
		signals: [{ resource: /\/\/js\.klevu\.com\/(?:core|klevu-js-v1)\// }],
	},
	{
		id: "searchanise",
		name: "Searchanise",
		website: "https://searchanise.io",
		category: "Search engine",
		signals: [
			{
				resource:
					/\/\/searchanise-\w+\.kxcdn\.com\/widgets\/|\/\/www\.searchanise\.com\/widgets\//,
			},
		],
	},
	{
		id: "boost-commerce",
		name: "Boost Commerce",
		website: "https://boostcommerce.net",
		category: "Search engine",
		// the search and filter app a Shopify shop runs, and the API it calls
		signals: [
			{
				resource:
					/\/\/cdn\.boostcommerce\.io\/|\/\/services\.mybcapps\.com\/bc-sf-filter\//,
			},
			{ js: "boostSDAppConfig" },
		],
	},
	{
		id: "unbxd",
		name: "Unbxd",
		website: "https://unbxd.com",
		category: "Search engine",
		signals: [
			{ resource: /\/unbxdAnalytics\.js/ },
			{ resource: /\/\/tracker\.unbxdapi\.com\// },
			{ js: "UnbxdSiteName" },
		],
	},
	// Video player
	{
		id: "youtube",
		name: "YouTube",
		website: "https://www.youtube.com",
		category: "Video player",
		signals: [
			// the player YouTube's embed code puts in an iframe, from either
			// of its domains; a link to a video only points at youtube.com/watch
			{
				dom: "iframe[src*='youtube.com/embed/'], iframe[src*='youtube-nocookie.com/embed/']",
			},
			{ resource: /\/\/www\.youtube(?:-nocookie)?\.com\/embed\// },
			// the IFrame Player API, and the script it loads
			{ js: "YT.Player" },
			{
				resource:
					/\/\/www\.youtube\.com\/(?:iframe_api|s\/player\/\w+\/www-widgetapi)/,
			},
		],
	},
	{
		id: "vimeo",
		name: "Vimeo",
		website: "https://vimeo.com",
		category: "Video player",
		signals: [
			// the player Vimeo's embed code puts in an iframe
			{ dom: "iframe[src*='player.vimeo.com/video/']" },
			{ resource: /\/\/player\.vimeo\.com\/video\/\d/ },
			// its Player SDK, from player.vimeo.com/api/player.js or npm
			{ js: "Vimeo.Player" },
			{
				script: /\/\*! @vimeo\/player v\d+\.\d+\.\d+ \| \(c\) \d{4} Vimeo/,
				label: "@vimeo/player banner",
			},
		],
	},
	{
		id: "videojs",
		name: "Video.js",
		website: "https://videojs.com",
		npm: "video.js",
		category: "Video player",
		signals: [
			{ js: "videojs.VERSION", version: true },
			{
				script: /\* Video\.js (\d+\.\d+\.\d+) <http:\/\/videojs\.com\/>/,
				label: "Video.js banner",
			},
			// what it puts on the player it builds around a <video>; a page
			// that only borrows its video-js class gets no control bar
			{ classes: ["video-js", "vjs-tech", "vjs-control-bar"], min: 2 },
		],
	},
	{
		id: "wistia",
		name: "Wistia",
		website: "https://wistia.com",
		category: "Video player",
		signals: [
			{ js: "Wistia.api" },
			{ resource: /fast\.wistia\.(?:com|net)\/(?:assets\/external|embed)\// },
		],
	},
	{
		id: "vidyard",
		name: "Vidyard",
		website: "https://www.vidyard.com",
		category: "Video player",
		signals: [
			{ js: "VidyardV4.api" },
			{ resource: /play\.vidyard\.com\/embed\// },
		],
	},
	{
		id: "mux",
		name: "Mux",
		website: "https://www.mux.com",
		category: "Video player",
		signals: [
			// the streams and thumbnails it serves
			{ resource: /\/\/(?:stream|image)\.mux\.com\// },
			{ dom: "mux-player, mux-video" },
		],
	},
	{
		id: "tolstoy",
		name: "Tolstoy",
		website: "https://www.gotolstoy.com",
		category: "Video player",
		signals: [{ resource: /\/\/(?:widget|play)\.gotolstoy\.com\// }],
	},
	{
		id: "brightcove",
		name: "Brightcove",
		website: "https://www.brightcove.com",
		category: "Video player",
		// the player a site's account publishes
		signals: [
			{
				resource: /\/\/players\.brightcove\.net\/\d+\/\w+_\w+\/index\.min\.js/,
			},
		],
	},
	{
		id: "jw-player",
		name: "JW Player",
		website: "https://jwx.com",
		category: "Video player",
		signals: [
			{ js: "jwplayer.version", value: /^\d+\.\d+\.\d+/, version: true },
			{
				resource:
					/\/\/(?:cdn|ssl)\.jwplayer\.com\/|\/\/content\.jwplatform\.com\/libraries\//,
			},
		],
	},
	{
		id: "firework",
		name: "Firework",
		website: "https://www.firework.com",
		category: "Video player",
		signals: [
			{
				resource:
					/\/\/fireworkapi1\.com\/embed\/|\/\/(?:asset|cdn1-api)\.fireworktv\.com\//,
			},
		],
	},
	// Maps
	{
		id: "google-maps",
		name: "Google Maps",
		website: "https://mapsplatform.google.com",
		category: "Maps",
		icon: "googlemaps",
		signals: [
			// the release of the Maps JavaScript API the page loaded
			{ js: "google.maps.version", version: true },
			{ resource: /\/\/maps\.googleapis\.com\/maps\/api\/js\b/ },
			// a map embedded as an iframe; a link to a place only points at
			// google.com/maps
			{ dom: "iframe[src*='google.com/maps/embed']" },
			{ resource: /\/\/(?:www\.|maps\.)?google\.com\/maps\/embed\b/ },
		],
	},
	{
		id: "leaflet",
		name: "Leaflet",
		website: "https://leafletjs.com",
		npm: "leaflet",
		category: "Maps",
		signals: [
			{
				script:
					/Leaflet (\d+\.\d+\.\d+)(?:\+[\w.-]+)?, a JS library for interactive maps/,
				label: "Leaflet banner",
			},
			// the global its build sets; L is a short name, so it counts only
			// with a version, and only as half
			{ js: "L.version", value: /^\d+\.\d+\.\d+/, version: true, weight: 50 },
			// what it puts on a map it draws; its stylesheet alone puts none
			{
				classes: ["leaflet-container", "leaflet-pane", "leaflet-map-pane"],
				min: 2,
			},
		],
	},
	{
		id: "mapbox",
		name: "Mapbox",
		website: "https://www.mapbox.com",
		npm: "mapbox-gl",
		category: "Maps",
		signals: [
			// the box Mapbox GL draws its map in
			{ dom: ".mapboxgl-map" },
			// the styles, tiles and fonts it asks its own API for
			{ resource: /\/\/api\.mapbox\.com\/(?:styles|v4|fonts)\// },
		],
	},
	{
		id: "openlayers",
		name: "OpenLayers",
		website: "https://openlayers.org",
		npm: "ol",
		category: "Maps",
		// the box it draws its map in
		signals: [{ dom: ".ol-viewport" }],
	},
	// Bot protection
	{
		id: "datadome",
		name: "DataDome",
		website: "https://datadome.co",
		category: "Bot protection",
		signals: [
			{ resource: /js\.datadome\.co\/|captcha-delivery\.com/ },
			{ js: "ddjskey" },
		],
	},
	{
		id: "turnstile",
		name: "Cloudflare Turnstile",
		website:
			"https://www.cloudflare.com/application-services/products/turnstile/",
		icon: "cloudflare",
		category: "Bot protection",
		signals: [
			{ resource: /challenges\.cloudflare\.com\/turnstile\// },
			{ js: "turnstile.render" },
		],
	},
	{
		id: "recaptcha",
		name: "reCAPTCHA",
		website: "https://developers.google.com/recaptcha",
		icon: "googlesignin",
		category: "Bot protection",
		// only its script: hCaptcha defines window.grecaptcha too
		signals: [
			{
				resource:
					/(?:google\.com|recaptcha\.net)\/recaptcha\/|gstatic\.com\/recaptcha\//,
			},
		],
	},
	{
		id: "hcaptcha",
		name: "hCaptcha",
		website: "https://www.hcaptcha.com",
		category: "Bot protection",
		signals: [
			{ resource: /\/\/(?:js\.|newassets\.)?hcaptcha\.com\// },
			{ js: "hcaptcha.render" },
		],
	},
	{
		id: "kasada",
		name: "Kasada",
		website: "https://www.kasada.io",
		category: "Bot protection",
		signals: [{ js: "KPSDK" }, { resource: /[?&]x-kpsdk-v=/ }],
	},
	{
		id: "human",
		name: "HUMAN",
		website: "https://www.humansecurity.com",
		category: "Bot protection",
		// its sensor, loaded under the site's app id
		signals: [
			{
				resource:
					/\/\/client\.(?:px-cloud\.net|perimeterx\.net)\/PX\w+\/main\.min\.js/,
			},
			{ js: "_pxAppId" },
		],
	},
	{
		id: "forter",
		name: "Forter",
		website: "https://www.forter.com",
		category: "Bot protection",
		signals: [{ resource: /\.cdn4\.forter\.com\/sn\/\w+\/script\.js/ }],
	},
	{
		id: "sift",
		name: "Sift",
		website: "https://sift.com",
		category: "Bot protection",
		signals: [{ resource: /\/\/cdn\.sift\.com\/s\.js/ }, { js: "_sift" }],
	},
	// Cookie consent
	{
		id: "onetrust",
		name: "OneTrust",
		website: "https://www.onetrust.com",
		category: "Cookie consent",
		signals: [
			{ resource: /cdn\.cookielaw\.org\/|otSDKStub\.js|otBannerSdk\.js/ },
		],
	},
	{
		id: "funding-choices",
		name: "Funding Choices",
		website: "https://support.google.com/fundingchoices",
		category: "Cookie consent",
		icon: "googlelogo",
		signals: [
			// the consent messages Google serves for AdSense, Ad Manager and
			// AdMob, as Privacy & messaging
			{ resource: /\/\/fundingchoicesmessages\.google\.com\// },
			// what that script adds to the googlefc queue the tag sets up
			{ js: "googlefc.ConsentStatusEnum" },
		],
	},
	{
		id: "cookieyes",
		name: "CookieYes",
		website: "https://www.cookieyes.com",
		category: "Cookie consent",
		signals: [
			{ resource: /\/\/cdn-cookieyes\.com\// },
			// what its banner script sets, also from its WordPress plugin
			{ js: "getCkyConsent" },
			{ dom: ".cky-consent-container" },
		],
	},
	{
		id: "cookiebot",
		name: "Cookiebot",
		website: "https://www.cookiebot.com",
		category: "Cookie consent",
		signals: [
			{ resource: /\/\/consent\.cookiebot\.(?:com|eu)\// },
			{ js: "Cookiebot.renew" },
			{ dom: "#CybotCookiebotDialog" },
		],
	},
	{
		id: "iubenda",
		name: "iubenda",
		website: "https://www.iubenda.com",
		category: "Cookie consent",
		signals: [
			// its consent and policy scripts; a link to a policy on
			// iubenda.com loads none of them
			{ resource: /\/\/cdn\.iubenda\.com\// },
			{ js: "_iub.csConfiguration" },
			{ dom: "#iubenda-cs-banner" },
		],
	},
	{
		id: "didomi",
		name: "Didomi",
		website: "https://www.didomi.io",
		category: "Cookie consent",
		signals: [
			// the host its SDK loads from
			{ resource: /\/\/sdk\.privacy-center\.org\// },
			{ js: "Didomi.getUserStatus" },
			{ dom: "#didomi-host" },
		],
	},
	{
		id: "sourcepoint",
		name: "Sourcepoint",
		website: "https://sourcepoint.com",
		category: "Cookie consent",
		signals: [
			{ resource: /\/\/cdn\.privacy-mgmt\.com\/(?:unified|wrapper)\// },
			{ js: "_sp_", weight: 50 },
		],
	},
	{
		id: "usercentrics",
		name: "Usercentrics",
		website: "https://usercentrics.com",
		category: "Cookie consent",
		signals: [
			{ resource: /\/\/(?:web\.cmp|app)\.usercentrics\.eu\// },
			{ js: "UC_UI" },
		],
	},
	{
		id: "trustarc",
		name: "TrustArc",
		website: "https://trustarc.com",
		category: "Cookie consent",
		signals: [
			{
				resource: /\/\/consent\.trustarc\.com\/(?:notice|asset|autoblockasset)/,
			},
			// its name from when it was TRUSTe
			{ js: "truste" },
		],
	},
	{
		id: "axeptio",
		name: "Axeptio",
		website: "https://www.axeptio.eu",
		category: "Cookie consent",
		signals: [
			{ resource: /\/\/static\.axept\.io\/sdk\.js/ },
			{ js: "axeptioSettings" },
		],
	},
	{
		id: "osano",
		name: "Osano",
		website: "https://www.osano.com",
		category: "Cookie consent",
		signals: [
			// its banner, by the customer's id and the site's
			{ resource: /\/\/cmp\.osano\.com\/[\w-]+\/[\w-]+\/osano\.js/ },
			{ js: "Osano" },
		],
	},
	{
		id: "cookiefirst",
		name: "CookieFirst",
		website: "https://cookiefirst.com",
		category: "Cookie consent",
		signals: [
			{ resource: /\/\/consent\.cookiefirst\.com\// },
			{ js: "CookieFirst" },
		],
	},
	{
		id: "ketch",
		name: "Ketch",
		website: "https://www.ketch.com",
		category: "Cookie consent",
		signals: [
			{
				resource:
					/\/\/global\.ketchcdn\.com\/web\/v\d+\/config\/[\w-]+\/[\w-]+\/boot\.js/,
			},
			{
				resource:
					/\/\/cdn\.ketchjs\.com\/ketchtag\/stable\/v(\d+\.\d+)\/ketch-sdk\.js/,
			},
		],
	},
	{
		id: "transcend",
		name: "Transcend",
		website: "https://transcend.io",
		category: "Cookie consent",
		signals: [{ resource: /\/\/transcend-cdn\.com\/cm\/[\w-]+\/airgap\.js/ }],
	},
	// Customer support
	{
		id: "help-scout",
		name: "Help Scout",
		website: "https://www.helpscout.com",
		category: "Customer support",
		icon: "helpscout",
		signals: [{ resource: /beacon-v2\.helpscout\.net/ }],
	},
	{
		id: "crisp",
		name: "Crisp",
		website: "https://crisp.chat",
		category: "Customer support",
		signals: [
			{ resource: /client\.crisp\.chat\// },
			{ js: "CRISP_WEBSITE_ID" },
		],
	},
	{
		id: "intercom",
		name: "Intercom",
		website: "https://www.intercom.com",
		category: "Customer support",
		signals: [
			{ resource: /widget\.intercom\.io\/widget\/|js\.intercomcdn\.com\// },
			{ js: "intercomSettings" },
		],
	},
	{
		id: "tawk",
		name: "Tawk.to",
		website: "https://www.tawk.to",
		category: "Customer support",
		signals: [{ js: "Tawk_API" }, { resource: /embed\.tawk\.to\// }],
	},
	{
		id: "livechat",
		name: "LiveChat",
		website: "https://www.livechat.com",
		category: "Customer support",
		signals: [
			{ js: "LiveChatWidget" },
			{ resource: /cdn\.livechatinc\.com\/tracking\.js/ },
		],
	},
	{
		id: "tidio",
		name: "Tidio",
		website: "https://www.tidio.com",
		category: "Customer support",
		signals: [{ js: "tidioChatApi" }, { resource: /code\.tidio\.co\// }],
	},
	{
		id: "olark",
		name: "Olark",
		website: "https://www.olark.com",
		category: "Customer support",
		signals: [
			{ js: "olark.configure" },
			{ resource: /static\.olark\.com\/jsclient\/loader/ },
		],
	},
	{
		id: "gorgias",
		name: "Gorgias",
		website: "https://www.gorgias.com",
		category: "Customer support",
		signals: [{ js: "GorgiasChat" }, { resource: /config\.gorgias\.chat\// }],
	},
	{
		id: "zoho-salesiq",
		name: "Zoho SalesIQ",
		website: "https://www.zoho.com/salesiq/",
		category: "Customer support",
		icon: "zoho",
		signals: [
			{ js: "$zoho.salesiq" },
			{ resource: /salesiq\.zoho(?:public)?\.[a-z.]+\/widget/ },
		],
	},
	{
		id: "chatwoot",
		name: "Chatwoot",
		website: "https://www.chatwoot.com",
		category: "Customer support",
		signals: [
			{ js: "chatwootSDK" },
			{ resource: /app\.chatwoot\.com\/packs\/js\/sdk\.js/ },
		],
	},
	{
		id: "smartsupp",
		name: "Smartsupp",
		website: "https://www.smartsupp.com",
		category: "Customer support",
		signals: [
			// the site's key its snippet hands the chat
			{ js: "_smartsupp.key" },
			{ resource: /smartsuppchat\.com\/loader\.js/ },
		],
	},
	{
		id: "jivochat",
		name: "JivoChat",
		website: "https://www.jivochat.com",
		category: "Customer support",
		signals: [
			{ js: "jivo_api" },
			{ resource: /code\.jivo(?:site\.com|\.ru)\// },
		],
	},
	{
		id: "featurebase",
		name: "Featurebase",
		website: "https://www.featurebase.app",
		category: "Customer support",
		signals: [
			{ js: "Featurebase" },
			{ resource: /do\.featurebase\.app\/js\/sdk\.js|sdk\.featurebase\.app\// },
		],
	},
	{
		id: "hubspot-chat",
		name: "HubSpot Chat",
		website: "https://www.hubspot.com/products/crm/live-chat",
		category: "Customer support",
		icon: "hubspot",
		signals: [
			{ js: "HubSpotConversations" },
			{ resource: /js\.usemessages\.com\/conversations-embed\.js/ },
		],
	},
	{
		id: "zendesk",
		name: "Zendesk",
		website: "https://www.zendesk.com",
		category: "Customer support",
		signals: [
			// what a help center hosted on Zendesk sends
			{ header: ["x-zendesk-origin-server", /./] },
			// the API its chat and help widget gives the page
			{ js: "zE" },
			{ resource: /static\.zdassets\.com\/ekr\/snippet\.js/ },
		],
	},
	{
		id: "qualified",
		name: "Qualified",
		website: "https://www.qualified.com",
		category: "Customer support",
		signals: [{ resource: /\/\/js\.qualified\.com\/qualified\.js/ }],
	},
	{
		id: "gladly",
		name: "Gladly",
		website: "https://www.gladly.ai",
		category: "Customer support",
		signals: [
			{ resource: /\/\/cdn\.gladly\.com\/chat-sdk\// },
			{ js: "Gladly.init" },
		],
	},
	{
		id: "liveperson",
		name: "LivePerson",
		website: "https://www.liveperson.com",
		category: "Customer support",
		signals: [
			{ resource: /\/\/lptag\.liveperson\.net\/tag\/tag\.js/ },
			{ js: "lpTag.site", value: /^\d+$/ },
		],
	},
	{
		id: "genesys",
		name: "Genesys Cloud",
		website: "https://www.genesys.com/genesys-cloud",
		category: "Customer support",
		// the messenger bootstrap, from the region the site's account is in
		signals: [
			{
				resource:
					/\/\/apps\.(?:[\w-]+\.)?(?:pure\.cloud|mypurecloud\.(?:com|ie|de|jp)(?:\.au)?)\/genesys-bootstrap\//,
			},
		],
	},
	// Comments
	{
		id: "disqus",
		name: "Disqus",
		website: "https://disqus.com",
		category: "Comments",
		// the embed and the comment counts, under the site's own short name
		signals: [{ resource: /\/\/[\w-]+\.disqus\.com\/(?:embed|count)\.js/ }],
	},
	{
		id: "giscus",
		name: "giscus",
		website: "https://giscus.app",
		category: "Comments",
		signals: [
			{ resource: /\/\/giscus\.app\/client\.js/ },
			{ dom: "iframe.giscus-frame" },
		],
	},
	{
		id: "utterances",
		name: "utterances",
		website: "https://utteranc.es",
		category: "Comments",
		signals: [
			{ resource: /\/\/utteranc\.es\/client\.js/ },
			{ dom: "iframe.utterances-frame" },
		],
	},
	{
		id: "openweb",
		name: "OpenWeb",
		website: "https://www.openweb.com",
		category: "Comments",
		// once Spot.IM, and still served from its address. Its ad exchange
		// answers other sites' auctions, so only the launcher counts.
		signals: [{ resource: /\/\/launcher\.spot\.im\/spot\/sp_\w+/ }],
	},
	{
		id: "viafoura",
		name: "Viafoura",
		website: "https://viafoura.com",
		category: "Comments",
		signals: [{ resource: /\/\/cdn\.viafoura\.net\/entry\/index\.js/ }],
	},
	{
		id: "coral",
		name: "Coral",
		website: "https://coralproject.net",
		category: "Comments",
		signals: [
			{ resource: /\/\/[\w-]+\.coral\.coralproject\.net\// },
			{ js: "Coral.createStreamEmbed" },
		],
	},
	// Product tours
	{
		id: "appcues",
		name: "Appcues",
		website: "https://www.appcues.com",
		category: "Product tours",
		signals: [
			{ resource: /\/\/fast\.appcues\.com\/\d+\.js/ },
			{ js: "Appcues.identify" },
		],
	},
	{
		id: "userpilot",
		name: "Userpilot",
		website: "https://userpilot.com",
		category: "Product tours",
		signals: [
			{
				resource:
					/\/\/js\.userpilot\.io\/sdk\/(?:version\/(\d+\.\d+\.\d+)\/|latest)/,
			},
		],
	},
	{
		id: "walkme",
		name: "WalkMe",
		website: "https://www.walkme.com",
		category: "Product tours",
		// the snippet the site's account publishes, from its region's CDN
		signals: [
			{ resource: /\/\/(?:[a-z]{2}-)?cdn\.walkme\.com\/users\/\w+\// },
			{ js: "WalkMeAPI" },
		],
	},
	{
		id: "chameleon",
		name: "Chameleon",
		website: "https://www.chameleon.io",
		category: "Product tours",
		signals: [
			{ resource: /\/\/fast\.trychameleon\.com\/messo\// },
			{ js: "chmln.identify" },
		],
	},
	{
		id: "navattic",
		name: "Navattic",
		website: "https://www.navattic.com",
		category: "Product tours",
		// its SDK, and the interactive demos a page frames
		signals: [
			{
				resource:
					/\/\/js\.navattic\.com\/sdk\.js|\/\/capture\.navattic\.com\/\w+/,
			},
		],
	},
	{
		id: "storylane",
		name: "Storylane",
		website: "https://www.storylane.io",
		category: "Product tours",
		signals: [
			{
				resource:
					/\/\/js\.storylane\.io\/js\/v\d\/storylane\.js|\/\/app\.storylane\.io\/(?:demo|share)\/\w+/,
			},
		],
	},
	// Forms & scheduling
	{
		id: "tally",
		name: "Tally",
		website: "https://tally.so",
		category: "Forms & scheduling",
		signals: [
			{ js: "Tally.openPopup" },
			{ resource: /tally\.so\/widgets\/embed\.js|\/\/tally\.so\/embed\// },
		],
	},
	{
		id: "jotform",
		name: "Jotform",
		website: "https://www.jotform.com",
		category: "Forms & scheduling",
		signals: [{ resource: /cdn\.jotfor\.ms\/|form\.jotform\.com\/jsform\// }],
	},
	{
		id: "hubspot-forms",
		name: "HubSpot Forms",
		website: "https://www.hubspot.com/products/marketing/forms",
		category: "Forms & scheduling",
		icon: "hubspot",
		signals: [
			{ js: "hbspt.forms" },
			{ resource: /js\.hsforms\.net\/forms\/|\.hsforms\.com\/embed\// },
		],
	},
	{
		id: "chili-piper",
		name: "Chili Piper",
		website: "https://www.chilipiper.com",
		category: "Forms & scheduling",
		icon: "chilipiper",
		signals: [
			{
				resource:
					/js\.chilipiper\.com\/marketing\.js|[\w-]+\.chilipiper\.com\/(?:concierge-js|chat\/(?:embed|loader))\//,
			},
		],
	},
	{
		id: "marketo-forms",
		name: "Marketo Forms",
		website: "https://business.adobe.com/products/marketo.html",
		icon: "adobe",
		category: "Forms & scheduling",
		signals: [
			// Forms 2.0, served from the site's Marketo landing page domain
			{ js: "MktoForms2.loadForm" },
			{ resource: /\/js\/forms2\/js\/forms2(?:\.min)?\.js/ },
		],
	},
	{
		id: "wisepops",
		name: "Wisepops",
		website: "https://wisepops.com",
		category: "Forms & scheduling",
		signals: [
			{ resource: /\/\/wisepops\.net\/h\/[\w-]+\/loader\.js/ },
			{ js: "WisePopsObject" },
		],
	},
	{
		id: "optimonk",
		name: "OptiMonk",
		website: "https://www.optimonk.com",
		category: "Forms & scheduling",
		signals: [
			{ resource: /\/\/onsite\.optimonk\.com\/script\.js/ },
			{ js: "OptiMonkRegistry" },
		],
	},
	{
		id: "calendly",
		name: "Calendly",
		website: "https://calendly.com",
		category: "Forms & scheduling",
		signals: [
			// the embed script, and the booking page it frames
			{
				resource:
					/\/\/assets\.calendly\.com\/assets\/external\/widget\.js|\/\/calendly\.com\/[\w/-]+\?[^#]*embed_domain=/,
			},
			{ js: "Calendly.initInlineWidget" },
		],
	},
	{
		id: "formspree",
		name: "Formspree",
		website: "https://formspree.io",
		category: "Forms & scheduling",
		// a form that posts to its endpoint
		signals: [{ dom: 'form[action^="https://formspree.io/f/"]' }],
	},
	{
		id: "qualtrics",
		name: "Qualtrics",
		website: "https://www.qualtrics.com",
		category: "Forms & scheduling",
		// the survey popups a site runs, and the surveys it frames
		signals: [
			{
				resource:
					/\/\/(?:[\w-]+\.)?siteintercept\.qualtrics\.com\/|\/\/[\w-]+\.qualtrics\.com\/jfe\/form\//,
			},
			{ js: "QSI.API" },
		],
	},
	{
		id: "medallia",
		name: "Medallia",
		website: "https://www.medallia.com",
		category: "Forms & scheduling",
		// the feedback forms a site's account publishes
		signals: [
			{
				resource:
					/\/\/resources\.digital-cloud(?:-[\w]+)?\.medallia\.(?:com|eu)\/\w+\/\d+\/onsite\/embed\.js/,
			},
			{ js: "KAMPYLE_ONSITE_SDK" },
		],
	},
	{
		id: "usabilla",
		name: "Usabilla",
		website: "https://www.surveymonkey.com/usabilla/",
		category: "Forms & scheduling",
		signals: [
			{ resource: /\/\/w\.usabilla\.com\/[\da-f]+\.js/ },
			{ js: "usabilla_live" },
		],
	},
	{
		id: "survicate",
		name: "Survicate",
		website: "https://survicate.com",
		category: "Forms & scheduling",
		signals: [
			{
				resource:
					/\/\/survey\.survicate\.com\/workspaces\/\w+\/web_surveys\.js/,
			},
		],
	},
	{
		id: "eventbrite",
		name: "Eventbrite",
		website: "https://www.eventbrite.com",
		category: "Forms & scheduling",
		// the checkout widget that sells tickets on the site's own page
		signals: [
			{
				resource:
					/\/\/www\.eventbrite\.[\w.]+\/static\/widgets\/eb_widgets\.js/,
			},
			{ js: "EBWidgets.createWidget" },
		],
	},
	// Hiring
	{
		id: "greenhouse",
		name: "Greenhouse",
		website: "https://www.greenhouse.com",
		category: "Hiring",
		// a job board embedded in the page, read from its API, or hosted
		signals: [
			{
				resource:
					/\/\/(?:job-)?boards(?:\.eu)?\.greenhouse\.io\/(?:embed\/job_board|[\w-]+\/?(?:\?|$))/,
			},
			{ resource: /\/\/(?:boards-)?api\.greenhouse\.io\/v1\/boards\// },
			{ url: /^https:\/\/(?:job-)?boards(?:\.eu)?\.greenhouse\.io\// },
		],
	},
	{
		id: "lever",
		name: "Lever",
		website: "https://www.lever.co",
		category: "Hiring",
		signals: [
			{ resource: /\/\/api\.lever\.co\/v0\/postings\// },
			{ resource: /\/\/jobs(?:\.eu)?\.lever\.co\/[\w-]+/ },
			{ url: /^https:\/\/jobs(?:\.eu)?\.lever\.co\// },
		],
	},
	{
		id: "ashby",
		name: "Ashby",
		website: "https://www.ashbyhq.com",
		category: "Hiring",
		signals: [
			{ resource: /\/\/jobs\.ashbyhq\.com\/[\w.%-]+/ },
			{ url: /^https:\/\/jobs\.ashbyhq\.com\// },
		],
	},
	{
		id: "workable",
		name: "Workable",
		website: "https://www.workable.com",
		category: "Hiring",
		signals: [
			{ resource: /\/\/apply\.workable\.com\/api\/v\d+\/widget\// },
			{ url: /^https:\/\/apply\.workable\.com\// },
		],
	},
	{
		id: "smartrecruiters",
		name: "SmartRecruiters",
		website: "https://www.smartrecruiters.com",
		category: "Hiring",
		signals: [
			{
				resource:
					/\/\/(?:www\.)?smartrecruiters\.com\/job-api\/public\/search\/widgets\//,
			},
			{ url: /^https:\/\/(?:jobs|careers)\.smartrecruiters\.com\// },
		],
	},
	{
		id: "teamtailor",
		name: "Teamtailor",
		website: "https://www.teamtailor.com",
		category: "Hiring",
		// a career site Teamtailor hosts, often under the company's own address
		signals: [
			{
				resource:
					/\/\/assets(?:-aws)?\.teamtailor-cdn\.com\/assets\/careersite-/,
			},
		],
	},
	// Reviews
	{
		id: "trustpilot",
		name: "Trustpilot",
		website: "https://www.trustpilot.com",
		category: "Reviews",
		signals: [
			{ js: "Trustpilot.loadFromElement" },
			{ resource: /widget\.trustpilot\.com\/bootstrap\// },
		],
	},
	{
		id: "yotpo",
		name: "Yotpo",
		website: "https://www.yotpo.com",
		category: "Reviews",
		signals: [
			{ js: "yotpoWidgetsContainer" },
			{
				resource: /cdn-widgetsrepository\.yotpo\.com\/|staticw2\.yotpo\.com\//,
			},
		],
	},
	{
		id: "loox",
		name: "Loox",
		website: "https://loox.app",
		category: "Reviews",
		signals: [{ resource: /\/\/loox\.io\/widget\// }, { js: "__looxLoaded" }],
	},
	{
		id: "okendo",
		name: "Okendo",
		website: "https://www.okendo.io",
		category: "Reviews",
		signals: [
			{ resource: /\/\/cdn-static\.okendo\.io\/reviews-widget/ },
			{ js: "okeWidgetApi" },
		],
	},
	{
		id: "stamped",
		name: "Stamped",
		website: "https://stamped.io",
		category: "Reviews",
		signals: [{ resource: /\/\/cdn1\.stamped\.io\/files\/widget/ }],
	},
	{
		id: "junip",
		name: "Junip",
		website: "https://junip.co",
		category: "Reviews",
		signals: [{ resource: /\/\/(?:widgets|scripts)\.juniphq\.com\// }],
	},
	{
		id: "judgeme",
		name: "Judge.me",
		website: "https://judge.me",
		category: "Reviews",
		signals: [
			// its widgets, from its own CDN or its Shopify app's folder
			{ resource: /\/\/cdn(?:widget)?\.judge\.me\/|\/judgeme-\d+\/assets\// },
			{ js: "jdgmSettings" },
		],
	},
	{
		id: "bazaarvoice",
		name: "Bazaarvoice",
		website: "https://www.bazaarvoice.com",
		category: "Reviews",
		// the deployment the site's account publishes, also through a Shopify proxy
		signals: [{ resource: /apps\.bazaarvoice\.com\/deployments\/[\w-]+\// }],
	},
	{
		id: "powerreviews",
		name: "PowerReviews",
		website: "https://www.powerreviews.com",
		category: "Reviews",
		signals: [
			{ resource: /\/\/ui\.powerreviews\.com\/stable\/(\d+\.\d+)\/ui\.js/ },
			{ js: "POWERREVIEWS.display" },
		],
	},
	// Email & push
	{
		id: "klaviyo",
		name: "Klaviyo",
		website: "https://www.klaviyo.com",
		category: "Email & push",
		signals: [
			{ js: "klaviyoModulesObject" },
			{ resource: /static\.klaviyo\.com\/onsite\/js\// },
		],
	},
	{
		id: "kit",
		name: "Kit",
		website: "https://kit.com",
		category: "Email & push",
		signals: [
			// the script of a sign-up form, on the creator's own page
			{
				resource:
					/[\w-]+\.(?:ck\.page|kit\.com)\/[\da-f]{10}\/index\.js|f\.convertkit\.com\//,
			},
		],
	},
	{
		id: "beehiiv",
		name: "beehiiv",
		website: "https://www.beehiiv.com",
		category: "Email & push",
		signals: [{ resource: /embeds\.beehiiv\.com\// }],
	},
	{
		id: "onesignal",
		name: "OneSignal",
		website: "https://onesignal.com",
		category: "Email & push",
		signals: [
			// the count its SDK keeps of how often it has loaded
			{ js: "__oneSignalSdkLoadCount" },
			{ resource: /cdn\.onesignal\.com\/sdks\// },
		],
	},
	{
		id: "attentive",
		name: "Attentive",
		website: "https://www.attentive.com",
		category: "Email & push",
		// its tag, in a folder named after the shop
		signals: [{ resource: /\/\/cdn\.attn\.tv\/[\w-]+\/dtag\.js/ }],
	},
	{
		id: "postscript",
		name: "Postscript",
		website: "https://postscript.io",
		category: "Email & push",
		// the SDK a shop loads to sign visitors up for its texts
		signals: [{ resource: /\/\/sdk\.postscript\.io\// }],
	},
	{
		id: "braze",
		name: "Braze",
		website: "https://www.braze.com",
		category: "Email & push",
		signals: [
			// its web SDK, from Braze's CDN or the site's own copy, and its API
			{ resource: /\/\/js\.appboycdn\.com\/web-sdk\/(\d+\.\d+)\// },
			{ resource: /\/\/sdk\.[\w-]+\.braze\.(?:com|eu)\/api\/v3\// },
			{ js: "braze.BrazeSdkMetadata" },
		],
	},
	{
		id: "wunderkind",
		name: "Wunderkind",
		website: "https://www.wunderkind.co",
		category: "Email & push",
		// once BounceX, and some sites still load it from that address
		signals: [
			{ resource: /\/\/tag\.(?:wknd\.ai|bounceexchange\.com)\/\d+\/i\.js/ },
		],
	},
	{
		id: "sailthru",
		name: "Sailthru",
		website: "https://www.sailthru.com",
		category: "Email & push",
		signals: [
			{ resource: /\/\/ak\.sail-horizon\.com\/spm\// },
			{ js: "Sailthru" },
		],
	},
	// Translation
	{
		id: "weglot",
		name: "Weglot",
		website: "https://www.weglot.com",
		category: "Translation",
		signals: [
			{ resource: /\/\/cdn\.weglot\.(?:com|us)\/weglot\.min\.js/ },
			{ js: "Weglot.getCurrentLang" },
		],
	},
	{
		id: "localize",
		name: "Localize",
		website: "https://localizejs.com",
		category: "Translation",
		signals: [
			{
				resource:
					/\/\/(?:global\.localizecdn|cdn\.localizejs)\.com\/localize\.js/,
			},
			{ js: "Localize.getLanguage" },
		],
	},
	{
		id: "gtranslate",
		name: "GTranslate",
		website: "https://gtranslate.com",
		category: "Translation",
		signals: [
			{ resource: /\/\/cdn\.gtranslate\.net\/widgets\// },
			{ js: "gtranslateSettings" },
		],
	},
	// Accessibility
	{
		id: "userway",
		name: "UserWay",
		website: "https://userway.org",
		category: "Accessibility",
		signals: [{ resource: /\/\/cdn\.userway\.org\/widget\.js/ }],
	},
	{
		id: "accessibe",
		name: "accessiBe",
		website: "https://accessibe.com",
		category: "Accessibility",
		signals: [
			{ resource: /\/\/acsbapp\.com\/apps\/app\/dist\/js\/app\.js/ },
			{ js: "acsbJS.init" },
		],
	},
	{
		id: "audioeye",
		name: "AudioEye",
		website: "https://www.audioeye.com",
		category: "Accessibility",
		signals: [{ resource: /\/\/(?:wsmcdn|ws)\.audioeye\.com\/aem?\.js/ }],
	},
	{
		id: "equalweb",
		name: "EqualWeb",
		website: "https://www.equalweb.com",
		category: "Accessibility",
		signals: [
			{
				resource:
					/\/\/cdn\.equalweb\.com\/core\/(\d+\.\d+\.\d+)\/accessibility\.js/,
			},
			{ js: "interdeal.version", version: true },
		],
	},
	{
		id: "recite-me",
		name: "Recite Me",
		website: "https://reciteme.com",
		category: "Accessibility",
		// the button its embed code draws, which loads the toolbar on a click
		signals: [
			{ js: "_createReciteButton" },
			{ resource: /\/\/api\.reciteme\.com\/asset\/js\?key=/ },
		],
	},
];
