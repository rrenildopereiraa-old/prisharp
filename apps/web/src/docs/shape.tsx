import { categoryCounts } from "virtual:catalog";
import { Proof } from "@/components/panel";
import Button from "@/components/ui/button";
import type { Found } from "@/demo";
import { Text } from "./layout";
import { Predict } from "./predict";

// names of the lengths the list's own run to, so each tile's bar is about as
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
 * skeleton shown while the list and its logos load. It has as many tiles as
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
				<ul className="m:0 p:0 sst:none d:g g:1 gtc:2 @sm:gtc:3 @lg:gtc:2 @xl:gtc:3">
					{Array.from({ length: count }, (_, index) => (
						<li key={index} className="min-w:0">
							<Button
								variant="ghost"
								size="sm"
								shape="none"
								tabIndex={-1}
								className="w:100% jc:fs fw:400"
							>
								<span className="w:5 h:5 fs:0 bg:well" />
								<span className="min-w:0 to:e ws:nw o:h">
									{NAMES[index % NAMES.length]}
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
