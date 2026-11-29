import type { SkulletConfig } from "skullet/react";

/**
 * How the docs' loading skeletons look: the page's ink, faint, with square
 * corners like the site's tiles and cards. A slow shimmer, which holds still
 * under reduced motion.
 */
export const SKELETON: NonNullable<SkulletConfig["theme"]> = {
	light: { base: "rgb(16 18 24 / 0.07)", highlight: "rgb(255 255 255 / 0.6)" },
	dark: {
		base: "rgb(238 240 245 / 0.07)",
		highlight: "rgb(238 240 245 / 0.06)",
	},
	animation: "shimmer",
	speed: "slow",
	radius: "0px",
};
