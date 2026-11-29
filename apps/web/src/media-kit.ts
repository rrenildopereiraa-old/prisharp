// Everything made for sharing Prisharp, newest first. The files live in
// public/media/, so each keeps its address at prisharp.com/media/<file>. Adding
// a post means adding its file there and one entry here.

export interface Media {
	/** The file's name in public/media/. */
	file: string;
	kind: "image" | "video";
	title: string;
	/** What it shows, also the image's alt text. */
	description: string;
	/** A short post to go with it. */
	post: string;
	/** When it was made, as YYYY-MM-DD. */
	added: string;
}

export const MEDIA: Media[] = [
	{
		file: "copy-as-markdown.mp4",
		kind: "video",
		title: "Copy as Markdown",
		description:
			"The popup reads nextjs.org, “Copy the list” copies its 10 technologies as Markdown, and the list is pasted into a README and previewed with its links.",
		post: "Curious how a site was built? Copy its whole tech stack as Markdown. prisharp.com",
		added: "2026-11-29",
	},
	{
		file: "show-on-page.png",
		kind: "image",
		title: "Show on page",
		description:
			"nextjs.org with its menu outlined in blue and labelled “Radix UI · 7 elements”, beside Prisharp’s Radix UI page and its Show on page button.",
		post: "Now it shows you where. Click “Show on page” and Prisharp outlines it on the site. prisharp.com",
		added: "2026-11-28",
	},
	{
		file: "evidence.png",
		kind: "image",
		title: "The evidence",
		description:
			"Prisharp’s page for Next.js on nextjs.org: its version, and three matches, each with where it came from and the matched text in blue.",
		post: "Prisharp doesn’t guess. Every find shows the code that gave it away. prisharp.com",
		added: "2026-11-28",
	},
	{
		file: "technology-list.png",
		kind: "image",
		title: "The list",
		description:
			"The Prisharp popup on nextjs.org, listing 10 technologies, from Next.js and React to Tailwind CSS and Vercel.",
		post: "What’s this site built with? One click and you know. prisharp.com",
		added: "2026-11-28",
	},
];

export interface Logo {
	file: string;
	title: string;
	/** The background it is drawn for. */
	on: "light" | "dark";
}

export const LOGOS: Logo[] = [
	{
		file: "brand/prisharp-logo-on-light.png",
		title: "Logo, for light backgrounds",
		on: "light",
	},
	{
		file: "brand/prisharp-logo-on-dark.png",
		title: "Logo, for dark backgrounds",
		on: "dark",
	},
	{
		file: "brand/prisharp-mark-on-light.svg",
		title: "Mark, for light backgrounds",
		on: "light",
	},
	{
		file: "brand/prisharp-mark-on-dark.svg",
		title: "Mark, for dark backgrounds",
		on: "dark",
	},
];
