import { useEffect, useState } from "react";
import { siFirefoxbrowser, siSafari } from "simple-icons";
import { firefoxZip } from "virtual:catalog";
import { BrowserMarks } from "@/components/browsers";
import Button from "@/components/ui/button";
import Dialog from "@/components/ui/dialog";
import { Tooltip } from "@/components/tooltip";
import { EDGE_STORE, STORE } from "@/links";
import { CARD, Code, Heading, Text } from "./layout";

/** A browser's mark, drawn large in the page's ink, its name in a tooltip. */
function Mark({ name, path }: { name: string; path: string }) {
	return (
		<Tooltip label={name}>
			<svg
				role="img"
				aria-label={name}
				viewBox="0 0 24 24"
				fill="currentColor"
				className="w:16 h:16"
			>
				<path d={path} />
			</svg>
		</Tooltip>
	);
}

// Ladybird's knot, from the app icon in its repository, drawn as a line
const LADYBIRD =
	"M512 512L543.25 549.77L574.05 585.96L603.5 619.01L631.15 647.34L656.55 669.82L679.04 685.11L698.37 693.2L714.11 693.2L725.8 685.11L733.44 669.82L736.59 647.34L735.69 619.01L730.07 585.96L720.41 549.77L706.69 512L689.16 474.23L668.24 438.04L644.19 404.99L617.44 376.66L588.89 354.18L558.76 338.89L527.74 330.8L496.26 330.8L465.24 338.89L435.11 354.18L406.56 376.66L379.81 404.99L355.76 438.04L334.84 474.23L317.31 512L303.59 549.77L293.93 585.96L288.31 619.01L287.41 647.34L290.56 669.82L298.2 685.11L309.89 693.2L325.63 693.2L344.96 685.11L367.45 669.82L392.85 647.34L420.5 619.01L449.95 585.96L480.75 549.77L512 512L543.25 474.23L574.05 438.04L603.5 404.99L631.15 376.66L656.55 354.18L679.04 338.89L698.37 330.8L714.11 330.8L725.8 338.89L733.44 354.18L736.59 376.66L735.69 404.99L730.07 438.04L720.41 474.23L706.69 512L689.16 549.77L668.24 585.96L644.19 619.01L617.44 647.34L588.89 669.82L558.76 685.11L527.74 693.2L496.26 693.2L465.24 685.11L435.11 669.82L406.56 647.34L379.81 619.01L355.76 585.96L334.84 549.77L317.31 512L303.59 474.23L293.93 438.04L288.31 404.99L287.41 376.66L290.56 354.18L298.2 338.89L309.89 330.8L325.63 330.8L344.96 338.89L367.45 354.18L392.85 376.66L420.5 404.99L449.95 438.04L480.75 474.23Z";

function LadybirdMark() {
	return (
		<Tooltip label="Ladybird">
			<svg
				role="img"
				aria-label="Ladybird"
				viewBox="254 254 516 516"
				fill="none"
				stroke="currentColor"
				strokeWidth={64}
				strokeLinejoin="round"
				className="w:16 h:16"
			>
				<path d={LADYBIRD} />
			</svg>
		</Tooltip>
	);
}

/** Saves the Firefox .zip, as its link would. */
function download() {
	const link = document.createElement("a");
	link.href = firefoxZip;
	link.download = "";
	link.click();
}

/** The steps to load the .zip in Firefox, in a dialog for whoever wants them. */
function FirefoxSteps() {
	// the docs' own wrapper, so the dialog takes its font and colors
	const [page, setPage] = useState<HTMLElement | null>(null);
	useEffect(
		() => setPage(document.querySelector<HTMLElement>("[data-docs]")),
		[],
	);

	return (
		<Dialog
			container={page ?? undefined}
			render={
				<Button variant="ghost" size="sm" shape="none" className="w:100%">
					How to install
				</Button>
			}
			className="us:none"
			shape="none"
			size="sm"
			title="Add Prisharp to Firefox"
			description="Until it's on Firefox Add-ons, Prisharp loads from the .zip."
			cancelLabel="Close"
			confirmLabel="Download .zip"
			onConfirm={download}
		>
			<ol className="m:0 pl:4 lst:d d:f fd:c g:1 fs:sm c:hint lh:5">
				<li>Download the .zip</li>
				<li>
					Open <Code>about:debugging</Code>
				</li>
				<li>Pick This Firefox, then Load Temporary Add-on</li>
				<li>Choose the .zip</li>
			</ol>
			<Text>It stays until Firefox restarts.</Text>
		</Dialog>
	);
}

// three across, each as tall as 9:16, from the lg breakpoint; one per row below
const TALL = `${CARD} @lg:ar:9/16`;
// the room between a card's name and its text, where its marks sit
const ART = "fg:1 d:f ai:c jc:c g:6 py:6";
// a card's buttons, one under the other and as wide as the card
const ACTIONS = "d:f fd:c g:2 us:none";

export function Browsers() {
	return (
		<ul className="m:0 p:0 sst:none d:g g:3 @lg:gtc:3">
			<li className={TALL}>
				<Heading>Chrome and Chromium</Heading>
				<div className={ART}>
					<BrowserMarks big />
				</div>
				<Text>
					Chrome, Edge, Opera, Brave, Arc and Helium. Updates come by
					themselves.
				</Text>
				<div className={ACTIONS}>
					<Button
						render={<a href={STORE} />}
						nativeButton={false}
						size="sm"
						shape="none"
						className="w:100%"
					>
						Chrome Web Store
					</Button>
					<Button
						render={<a href={EDGE_STORE} />}
						nativeButton={false}
						variant="secondary"
						size="sm"
						shape="none"
						className="w:100%"
					>
						Edge Add-ons
					</Button>
				</div>
			</li>
			<li className={TALL}>
				<Heading>Firefox 140 and later</Heading>
				<div className={ART}>
					<Mark name="Firefox" path={siFirefoxbrowser.path} />
				</div>
				<Text>From a .zip for now. Firefox Add-ons is coming.</Text>
				<div className={ACTIONS}>
					<Button
						render={<a href={firefoxZip} download />}
						nativeButton={false}
						variant="secondary"
						size="sm"
						shape="none"
						className="w:100%"
					>
						Download .zip
					</Button>
					<FirefoxSteps />
				</div>
			</li>
			<li className={`${TALL} bg:well`}>
				<Heading>Not supported</Heading>
				<div className={`${ART} c:hint`}>
					<Mark name="Safari" path={siSafari.path} />
					<LadybirdMark />
				</div>
				<Text>
					Phones and tablets, as Prisharp needs a computer. Safari, which only
					takes App Store extensions. Ladybird, which doesn't take extensions
					yet.
				</Text>
			</li>
		</ul>
	);
}
