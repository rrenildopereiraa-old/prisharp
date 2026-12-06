// Everything made for sharing Prisharp, newest first. The files live in the
// prisharp/ folder of github.com/rrenildopereiraa/media, and vercel.json passes
// prisharp.com/media/<file> on to it, so each keeps its address. Adding one
// means adding its file there and one entry here.

export interface Media {
	/** The file's name in the media repo's prisharp/ folder. */
	file: string;
	kind: "image" | "video";
	title: string;
	/** When it was made, as YYYY-MM-DD. */
	added: string;
}

export const MEDIA: Media[] = [
	{
		file: "count-on-icon.mp4",
		kind: "video",
		title: "The count on the toolbar icon",
		added: "2026-12-06",
	},
	{
		file: "spotted-stylex-threads-com.jpg",
		kind: "image",
		title: "Spotted: StyleX on threads.com",
		added: "2026-12-06",
	},
	{
		file: "spotted-speed-insights-clerk-com.jpg",
		kind: "image",
		title: "Spotted: Vercel Speed Insights on clerk.com",
		added: "2026-12-05",
	},
	{
		file: "spotted-rolldown-docs-astro-build.jpg",
		kind: "image",
		title: "Spotted: Rolldown on docs.astro.build",
		added: "2026-12-05",
	},
	{
		file: "spotted-zag-js-chakra-ui-com.jpg",
		kind: "image",
		title: "Spotted: Zag.js on chakra-ui.com",
		added: "2026-12-05",
	},
	{
		file: "spotted-base-ui-linear-app.jpg",
		kind: "image",
		title: "Spotted: Base UI on linear.app",
		added: "2026-12-05",
	},
	{
		file: "spotted-cmdk-resend-com.jpg",
		kind: "image",
		title: "Spotted: cmdk on resend.com",
		added: "2026-12-05",
	},
	{
		file: "spotted-preline-screwfast-uk.jpg",
		kind: "image",
		title: "Spotted: Preline on screwfast.uk",
		added: "2026-12-05",
	},
	{
		file: "spotted-ui-sdk-ui-shadcn-com.jpg",
		kind: "image",
		title: "Spotted: UI SDK on ui.shadcn.com",
		added: "2026-12-04",
	},
	{
		file: "ai-builders.mp4",
		kind: "video",
		title: "AI builders: v0, Lovable and Bolt",
		added: "2026-12-03",
	},
	{
		file: "teardown-tldraw-dev.jpg",
		kind: "image",
		title: "Teardown: tldraw.dev",
		added: "2026-11-29",
	},
	{
		file: "teardown-dragdropmath-com.jpg",
		kind: "image",
		title: "Teardown: dragdropmath.com",
		added: "2026-11-29",
	},
	{
		file: "teardown-3d-editor-com.jpg",
		kind: "image",
		title: "Teardown: 3d-editor.com",
		added: "2026-11-29",
	},
	{
		file: "fumadocs.png",
		kind: "image",
		title: "Fumadocs",
		added: "2026-11-29",
	},
	{
		file: "copy-as-markdown.mp4",
		kind: "video",
		title: "Copy as Markdown",
		added: "2026-11-29",
	},
	{
		file: "show-on-page.png",
		kind: "image",
		title: "Show on page",
		added: "2026-11-28",
	},
	{
		file: "evidence.png",
		kind: "image",
		title: "The evidence",
		added: "2026-11-28",
	},
	{
		file: "technology-list.png",
		kind: "image",
		title: "The list",
		added: "2026-11-28",
	},
];

/** A logo, in one file for light backgrounds and one for dark. */
export interface Logo {
	title: string;
	format: "PNG" | "SVG";
	light: string;
	dark: string;
}

export const LOGOS: Logo[] = [
	{
		title: "Logo",
		format: "PNG",
		light: "brand/prisharp-logo-on-light.png",
		dark: "brand/prisharp-logo-on-dark.png",
	},
	{
		title: "Mark",
		format: "SVG",
		light: "brand/prisharp-mark-on-light.svg",
		dark: "brand/prisharp-mark-on-dark.svg",
	},
];
