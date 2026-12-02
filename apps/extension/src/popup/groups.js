// How the popup's list is grouped, picked under the count:
//
//   category  a group per category, in the order they list in; inside one, a
//             brand's technologies share a row when more than one is found
//   brand     a group per brand with more than one technology found, then
//             the rest under Other
//   none      one row per technology, as found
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

// The rows of one group: a technology alone, or a brand's together at the
// place of its first.
function rows(techs, brands) {
	const together = shared(techs);
	const out = [];
	const at = new Map();
	for (const tech of techs) {
		if (!together.has(tech.brand)) {
			out.push({ tech });
		} else if (at.has(tech.brand)) {
			at.get(tech.brand).techs.push(tech);
		} else {
			const row = {
				brand: brands.find((b) => b.id === tech.brand),
				techs: [tech],
			};
			at.set(tech.brand, row);
			out.push(row);
		}
	}
	return out;
}

/**
 * The list as groups of rows. A group has a `label` and a `count` (neither
 * for "none") and `rows`; a row is `{ tech }`, or `{ brand, techs }` for a brand's together.
 */
export function grouped(found, brands, by) {
	if (by === "brand") {
		const together = shared(found);
		const groups = brands
			.filter((brand) => together.has(brand.id))
			.map((brand) => ({
				label: brand.name,
				brand,
				count: found.filter((tech) => tech.brand === brand.id).length,
				rows: found
					.filter((tech) => tech.brand === brand.id)
					.map((tech) => ({ tech })),
			}))
			// the brand that comes first in the list, first
			.sort(
				(a, b) => found.indexOf(a.rows[0].tech) - found.indexOf(b.rows[0].tech),
			);
		const rest = found.filter((tech) => !together.has(tech.brand));
		if (rest.length) {
			groups.push({
				label: "Other",
				count: rest.length,
				rows: rest.map((tech) => ({ tech })),
			});
		}
		return groups;
	}
	if (by === "category") {
		const groups = [];
		for (const tech of found) {
			const last = groups.at(-1);
			if (last?.label === tech.category) last.techs.push(tech);
			else groups.push({ label: tech.category, techs: [tech] });
		}
		return groups.map(({ label, techs }) => ({
			label,
			count: techs.length,
			rows: rows(techs, brands),
		}));
	}
	return [{ rows: found.map((tech) => ({ tech })) }];
}
