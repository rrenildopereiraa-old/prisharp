import { siFirefoxbrowser, siSafari } from "simple-icons";
import { firefoxZip } from "virtual:catalog";
import { BrowserMarks } from "@/components/browsers";
import Button from "@/components/ui/button";
import { Tooltip } from "@/components/tooltip";
import { STORE } from "@/links";
import { CARD, Code, Heading, Text } from "./layout";

/** A browser's mark in the page's ink, its name in a tooltip. */
function Mark({ name, path }: { name: string; path: string }) {
	return (
		<Tooltip label={name}>
			<svg
				role="img"
				aria-label={name}
				viewBox="0 0 24 24"
				fill="currentColor"
				className="w:5 h:5"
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
				className="w:5 h:5"
			>
				<path d={LADYBIRD} />
			</svg>
		</Tooltip>
	);
}

const ACTION = "as:fs mt:auto us:none";

// four across on wide screens, each card tall and narrow, all one height
const TALL = `${CARD} @xl:p:4`;

export function Browsers() {
	return (
		<ul className="m:0 p:0 sst:none d:g g:3 @md:gtc:2 @xl:gtc:4">
			<li className={TALL}>
				<BrowserMarks only={["Chrome", "Edge", "Arc"]} />
				<Heading>Chrome and Chromium</Heading>
				<Text>
					Chrome, Edge, Brave, Opera, Vivaldi and Arc. Updates come by
					themselves.
				</Text>
				<Button
					render={<a href={STORE} />}
					nativeButton={false}
					size="sm"
					shape="none"
					className={ACTION}
				>
					Chrome Web Store
				</Button>
			</li>
			<li className={TALL}>
				<Mark name="Firefox" path={siFirefoxbrowser.path} />
				<Heading>Firefox 140 and later</Heading>
				<ol className="m:0 pl:4 @xl:pl:2 lst:d d:f fd:c g:1 fs:sm c:hint lh:5">
					<li>Download the .zip</li>
					<li>
						Open <Code>about:debugging</Code>
					</li>
					<li>Load Temporary Add-on</li>
				</ol>
				<Text>It stays until Firefox restarts. Firefox Add-ons is coming.</Text>
				<Button
					render={<a href={firefoxZip} download />}
					nativeButton={false}
					variant="secondary"
					size="sm"
					shape="none"
					className={ACTION}
				>
					Download .zip
				</Button>
			</li>
			<li className={`${TALL} bg:well`}>
				<Mark name="Safari" path={siSafari.path} />
				<Heading>Phones, tablets, Safari</Heading>
				<Text>
					Not supported. Prisharp is made for a computer, and Safari only takes
					extensions from Apple's App Store.
				</Text>
			</li>
			<li className={`${TALL} bg:well`}>
				<LadybirdMark />
				<Heading>Ladybird</Heading>
				<Text>
					Not supported. Ladybird is a new, independent browser, and it doesn't
					take extensions yet.
				</Text>
			</li>
		</ul>
	);
}
