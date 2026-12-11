// Runs inside the page, in the extension's own world, when "Show on page" is
// clicked: outlines the elements a match is on, like a browser's inspector,
// with a label naming the technology, and scrolls the first into view.
// `chrome.scripting` serializes this function, so it cannot use anything
// from outside its body. Clicking the page closes the popup, so the outline
// explains itself, and it goes away on Escape, on a click, or by itself.

export function outline(paths, label) {
	const lasts = 6000;
	const accent = "#2b44ff";
	const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

	// one outline at a time, from any earlier click
	globalThis.prisharpClear?.();

	const elements = paths
		.map((path) => {
			try {
				return document.querySelector(path);
			} catch {
				return null;
			}
		})
		.filter(Boolean);
	if (elements.length === 0) return 0;

	// A host of its own, with its styles inside a shadow root, so the page's
	// CSS can't reach the outline and the outline can't reach the page. Its
	// parts are named by attributes: these are not the popup's Stylecent classes.
	const host = document.createElement("prisharp-outline");
	host.style.cssText =
		"all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";
	const root = host.attachShadow({ mode: "closed" });
	const style = document.createElement("style");
	style.textContent = `
		[data-box] {
			position: fixed;
			box-sizing: border-box;
			border: 2px solid ${accent};
			background: rgb(43 68 255 / 0.12);
		}
		[data-label] {
			position: fixed;
			box-sizing: border-box;
			max-width: calc(100vw - 16px);
			padding: 2px 6px;
			overflow: hidden;
			background: ${accent};
			color: #fff;
			font: 500 12px/18px ui-monospace, Menlo, Consolas, monospace;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
		[data-layer] { transition: opacity 200ms; }
		[data-gone] { opacity: 0; }
		@media (prefers-reduced-motion: reduce) { [data-layer] { transition: none; } }
	`;
	const layer = document.createElement("div");
	layer.dataset.layer = "";
	const boxes = elements.map(() => {
		const box = document.createElement("div");
		box.dataset.box = "";
		layer.append(box);
		return box;
	});
	const tag = document.createElement("div");
	tag.dataset.label = "";
	tag.textContent =
		elements.length === 1 ? label : `${label} · ${elements.length} elements`;
	layer.append(tag);
	root.append(style, layer);
	document.documentElement.append(host);

	// Drawn where each element is now, again as the page scrolls or moves.
	let frame = 0;
	const draw = () => {
		frame = 0;
		elements.forEach((element, index) => {
			const { left, top, width, height } = element.getBoundingClientRect();
			Object.assign(boxes[index].style, {
				left: `${left}px`,
				top: `${top}px`,
				width: `${Math.max(width, 2)}px`,
				height: `${Math.max(height, 2)}px`,
			});
		});
		const first = elements[0].getBoundingClientRect();
		// above the first element, or inside its top when there's no room
		const above = first.top - 22;
		Object.assign(tag.style, {
			left: `${Math.min(Math.max(first.left, 8), innerWidth - 120)}px`,
			top: `${above >= 0 ? above : Math.max(first.top, 0)}px`,
		});
	};
	const redraw = () => {
		frame ||= requestAnimationFrame(draw);
	};

	const clear = () => {
		globalThis.prisharpClear = undefined;
		clearTimeout(timer);
		cancelAnimationFrame(frame);
		removeEventListener("scroll", redraw, true);
		removeEventListener("resize", redraw);
		removeEventListener("keydown", onKey, true);
		removeEventListener("pointerdown", clear, true);
		if (still) {
			host.remove();
			return;
		}
		layer.dataset.gone = "";
		setTimeout(() => host.remove(), 200);
	};
	const onKey = (event) => {
		if (event.key === "Escape") clear();
	};
	const timer = setTimeout(clear, lasts);
	globalThis.prisharpClear = clear;

	addEventListener("scroll", redraw, { capture: true, passive: true });
	addEventListener("resize", redraw, { passive: true });
	addEventListener("keydown", onKey, true);
	addEventListener("pointerdown", clear, true);

	elements[0].scrollIntoView({
		block: "center",
		inline: "nearest",
		behavior: still ? "auto" : "smooth",
	});
	draw();
	return elements.length;
}
