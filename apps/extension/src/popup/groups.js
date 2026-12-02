// How the popup's list is grouped, picked beside the count:
//
//   category  a group per category, in the order they list in
//   brand     a group per brand with more than one technology found, then
//             the rest under Other
//   none      every technology, with no groups
//
// `found` is what `detect` returns, already in category order.

export const GROUPINGS = ["category", "brand", "none"];

/** A technology's name under its brand: "Analytics" for Google Analytics. */
export function short(tech, brand) {
	const prefix = `${brand.name} `;
	return tech.name.startsWith(prefix) && tech.name.length > prefix.length
		? tech.name.slice(prefix.length)
		: tech.name;
}

// The brands with more than one technology among `techs`, by id.
function shared(techs) {
	const counts = new Map();
	for (const tech of techs) {
		if (tech.brand) counts.set(tech.brand, (counts.get(tech.brand) ?? 0) + 1);
	}
	return new Set([...counts].filter(([, n]) => n > 1).map(([id]) => id));
}

/**
 * The list as groups. A group has its `techs`, and a `label` for its heading
 * (none for "none"). A brand's group carries its `brand`, so its technologies
 * can show their short names.
 */
export function grouped(found, brands, by) {
	if (by === "brand") {
		const together = shared(found);
		const groups = brands
			.filter((brand) => together.has(brand.id))
			.map((brand) => ({
				label: brand.name,
				brand,
				techs: found.filter((tech) => tech.brand === brand.id),
			}))
			// the brand that comes first in the list, first
			.sort((a, b) => found.indexOf(a.techs[0]) - found.indexOf(b.techs[0]));
		const rest = found.filter((tech) => !together.has(tech.brand));
		if (rest.length) groups.push({ label: "Other", techs: rest });
		return groups;
	}
	if (by === "category") {
		const groups = [];
		for (const tech of found) {
			const last = groups.at(-1);
			if (last?.label === tech.category) last.techs.push(tech);
			else groups.push({ label: tech.category, techs: [tech] });
		}
		return groups;
	}
	return [{ techs: found }];
}
