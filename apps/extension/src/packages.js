// What "Copy the list" writes: the npm packages among what was found, on one
// line, in the order the popup lists them, ready to paste into an install
// command or a prompt:
//
//   react, next, tailwindcss
//
// Services, hosts and CDNs have no package, so they're left out.

export const packages = (found) =>
	[...new Set(found.map((tech) => tech.npm).filter(Boolean))].join(", ");
