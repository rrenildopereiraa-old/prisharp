// The list as Markdown, to paste into a README, an issue or a post:
//
//   **example.com** is built with:
//
//   - App framework: [Next.js](https://nextjs.org) 16.4.6
//
// One line per technology in the order the popup lists them, each linked to
// its site, with its version when Prisharp read one. Grouped by brand, a
// brand's technologies share one line, under its name:
//
//   - Google: [Google Analytics](…), [Google Tag Manager](…)

import { grouped } from "./groups.js";

// Brackets in a name would end the link text early.
const text = (value) => value.replace(/[[\]\\]/g, "\\$&");

const link = (tech) =>
	[`[${text(tech.name)}](${tech.website})`, tech.version]
		.filter(Boolean)
		.join(" ");

export function markdown(hostname, found, brands = [], by = "none") {
	const lines =
		by === "brand"
			? grouped(found, brands, "brand").flatMap((group) =>
					group.brand
						? [
								`- ${text(group.label)}: ${group.rows.map(({ tech }) => link(tech)).join(", ")}`,
							]
						: group.rows.map(({ tech }) => `- ${tech.category}: ${link(tech)}`),
				)
			: found.map((tech) => `- ${tech.category}: ${link(tech)}`);
	return [`**${hostname}** is built with:`, "", ...lines].join("\n");
}
