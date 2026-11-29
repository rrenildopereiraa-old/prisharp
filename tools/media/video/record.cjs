// node record.js <ext dir> <story file in ext> <site url> <site match> <out dir>
const { chromium } = require("playwright");
const fs = require("fs");
// node record.cjs <ext copy> <story file in it> <site url> <site host> <out dir>
// The host is only for the reader: the story opens the popup on it.
const [ext, story, site, , outDir] = process.argv.slice(2);
const FPS = 30;
void (async () => {
	fs.rmSync(`${outDir}/frames`, { recursive: true, force: true });
	fs.mkdirSync(`${outDir}/frames`, { recursive: true });
	const ctx = await chromium.launchPersistentContext("", {
		headless: true,
		channel: "chromium",
		args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
		viewport: { width: 1360, height: 748 },
		deviceScaleFactor: 2,
	});
	let [sw] = ctx.serviceWorkers();
	if (!sw) sw = await ctx.waitForEvent("serviceworker");
	const id = sw.url().split("/")[2];
	const origin = `chrome-extension://${id}`;

	const page = await ctx.newPage();
	await page
		.goto(site, { waitUntil: "networkidle", timeout: 60000 })
		.catch(() => {});
	await page.waitForTimeout(2500);
	const siteShot = (await page.screenshot()).toString("base64");

	const st = await ctx.newPage();
	await st.setViewportSize({ width: 1920, height: 1080 });
	await st.goto(`${origin}/stage.html`);
	await st.evaluate(() =>
		localStorage.setItem(
			"prisharp:settings",
			JSON.stringify({ showCopy: true, format: "markdown" }),
		),
	);
	await st.addScriptTag({ url: `${origin}/${story}` });
	await st.evaluate(
		(b64) =>
			new Promise((r) => {
				const i = document.getElementById("site");
				i.onload = r;
				i.src = `data:image/png;base64,${b64}`;
			}),
		siteShot,
	);
	await st.evaluate(() => document.fonts.ready);
	const duration = await st.evaluate(() => window.DURATION);

	const events = [];
	for (let n = 0; n < duration * FPS; n++) {
		const t = n / FPS;
		const ev = await st.evaluate((t) => window.seek(t), t);
		events.push(...ev);
		if (ev.length) {
			// let the real popup do what the click asked
			await st.waitForTimeout(250);
		}
		// after opening, wait for the popup to finish reading the page
		if (t >= 1.45 && t < 1.45 + 1 / FPS) {
			await st.waitForFunction(
				() =>
					document
						.getElementById("frame")
						.contentDocument?.querySelector("#list:not([hidden]) li"),
				null,
				{ timeout: 30000 },
			);
		}
		if (ev.some(([, k]) => k === "click") && t >= 3.5 && t < 3.5 + 1 / FPS) {
			const text = await st.evaluate(() => window.__copied);
			await st.evaluate((x) => window.setMarkdown(x), text);
			fs.writeFileSync(`${outDir}/clipboard.txt`, text);
		}
		await st.evaluate((t) => window.seek(t), t);
		await st.screenshot({
			path: `${outDir}/frames/${String(n).padStart(5, "0")}.jpg`,
			type: "jpeg",
			quality: 94,
			scale: "css",
		});
	}
	fs.writeFileSync(
		`${outDir}/events.json`,
		JSON.stringify({ duration, events }),
	);
	await ctx.close();
})();
