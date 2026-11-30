import { categoryCounts } from "virtual:catalog";
import { Proof } from "@/components/panel";
import Button from "@/components/ui/button";
import type { Found } from "@/demo";
import { Text } from "./layout";
import { Predict } from "./predict";

// names of the lengths the list's own run to, so each row's bar is about as
// wide as the name that will take its place
const NAMES = [
	"Astro",
	"Cloudflare",
	"Google Analytics",
	"jQuery",
	"Next.js",
	"Tailwind CSS",
	"Vercel",
	"WordPress",
	"Shopify",
];

/** A technology as the evidence card draws it, to be measured, never read. */
const SAMPLE: Found = {
	id: "sample",
	name: "Technology",
	icon: "sample",
	category: "Category",
	website: "https://prisharp.com",
	implies: [],
	evidence: [
		{ kind: "Script", text: "/_next/static/chunks/main.js" },
		{ kind: "Global", text: "window.__NEXT_DATA__" },
		{ kind: "Header", text: "x-powered-by: Next.js" },
	],
};

/**
 * The technologies page drawn from sample data, in its own layout, for the
 * skeleton shown while the list and its logos load. It has as many rows as
 * the category it opens on.
 */
export function TechnologiesShape({ category }: { category: string }) {
	const count =
		categoryCounts.find(([name]) => name === category)?.[1] ?? NAMES.length;
	return (
		<div className="d:f fd:c g:6 @lg:fd:rr @lg:ai:fs">
			<div className="d:none jc:c p:4 bw:1 bc:line bg:well @lg:d:f @lg:fs:0">
				<Proof tech={SAMPLE} />
			</div>
			<div className="d:f fd:c g:5 fg:1 min-w:0">
				<Predict
					list={[]}
					label="Search"
					placeholder="Technologies"
					logo={() => null}
					onPick={() => {}}
				/>
				<div className="d:f ai:c jc:sb g:3">
					<p className="m:0 fs:md c:hint">{count} technologies</p>
					{/* the phone's Categories button, as the page draws it */}
					<Button
						variant="secondary"
						size="sm"
						shape="none"
						tabIndex={-1}
						className="@md:d:none"
					>
						Categories
					</Button>
				</div>
				{/* the dots' legend, as the page draws it */}
				<ul className="m:0 p:0 sst:none d:f fw:w cg:4 rg:1 fs:sm c:hint">
					<li>New in 1.0.0</li>
					<li>In the stores</li>
					<li>Dev build only</li>
				</ul>
				<ul className="m:0 p:0 sst:none d:f fd:c">
					{Array.from({ length: count }, (_, index) => (
						<li key={index}>
							<Button
								variant="ghost"
								size="sm"
								shape="none"
								tabIndex={-1}
								className="w:100% h:auto min-h:10 py:2 g:3 jc:sb ta:l ws:n fw:400"
							>
								<span className="d:f ai:c g:3 min-w:0">
									<span className="w:5 h:5 fs:0 bg:well" />
									<span className="fs:sm ow:bw">
										{NAMES[index % NAMES.length]}
									</span>
								</span>
								<span className="d:f ai:c g:4 fs:0 c:hint">
									<span className="w:28">Since 1.0.0</span>
									<span className="d:none w:18 ta:r @sm:d:ib @lg:d:none">
										3 traces
									</span>
								</span>
							</Button>
						</li>
					))}
				</ul>
				<Text>Missing one? Request a technology</Text>
			</div>
		</div>
	);
}
