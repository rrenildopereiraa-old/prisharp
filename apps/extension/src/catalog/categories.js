// Every technology Prisharp knows, as data: one file each, in
// technologies/<category>/<id>.js, listed in that folder's order.js. Nothing
// there runs: the collector reads the page, then `detect` scores each
// entry's signals against it.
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
//             { file: "/stylecent.config.mjs", content: /stylecent/ }
//   found     these technologies were all found too
//
// A pattern too dense to read as evidence can carry a `label`, which the
// popup shows in its place.
//
// A technology that comes from a company or a product family with others
// in the catalog names it in `brand`, one of the brands below, so the popup
// can group Google Analytics with Google Tag Manager.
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

// The brands that technologies name in `brand`: an id, the name the popup
// groups them under, and the logo it shows for the group.
export const brands = [
	{ id: "google", name: "Google", icon: "google" },
	{ id: "adobe", name: "Adobe", icon: "adobe" },
	{ id: "amazon", name: "Amazon", icon: "aws" },
	{ id: "microsoft", name: "Microsoft", icon: "microsoft" },
	{ id: "cloudflare", name: "Cloudflare", icon: "cloudflare" },
	{ id: "vercel", name: "Vercel", icon: "vercel" },
	{ id: "nextjs", name: "Next.js", icon: "nextjs" },
	{ id: "salesforce", name: "Salesforce", icon: "salesforce" },
	{ id: "hubspot", name: "HubSpot", icon: "hubspot" },
	{ id: "akamai", name: "Akamai", icon: "akamai" },
	{ id: "bunny", name: "Bunny", icon: "bunny-fonts" },
	{ id: "wordpress", name: "WordPress", icon: "wordpress" },
	{ id: "jquery", name: "jQuery", icon: "jquery" },
	{ id: "tanstack", name: "TanStack", icon: "tanstack" },
	{ id: "phoenix", name: "Phoenix", icon: "phoenixframework" },
	{ id: "bootstrap", name: "Bootstrap", icon: "bootstrap" },
	{ id: "radix", name: "Radix", icon: "radix" },
	{ id: "tailwind", name: "Tailwind", icon: "tailwindcss" },
	{ id: "angular", name: "Angular", icon: "angular" },
	{ id: "algolia", name: "Algolia", icon: "algolia" },
	{ id: "apple", name: "Apple", icon: "apple" },
	{ id: "paypal", name: "PayPal", icon: "paypal" },
	{ id: "klaviyo", name: "Klaviyo", icon: "klaviyo" },
	{ id: "yotpo", name: "Yotpo", icon: "yotpo" },
];
