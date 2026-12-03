import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Skeleton } from "skullet/react";
import { catalog, categories, logoLoaders, store } from "virtual:catalog/docs";
import { LogosContext } from "@/components/logo";
import { rank } from "@/famous";
import { Proof } from "@/components/panel";
import Button from "@/components/ui/button";
import Drawer from "@/components/ui/drawer";
import type { Found } from "@/demo";
import { REPO } from "@/links";
import { DarkContext } from "@/theme";
import { show, useCategory } from "./category";
import { CategoryIndex } from "./index-list";
import { LINK, Text } from "./layout";
import { Predict } from "./predict";

type Tech = (typeof catalog)[number];

const REQUEST = `${REPO}/issues/new?template=technology.yml`;

/** A technology as the popup's evidence page reads it. Weak traces say so. */
const found = (tech: Tech): Found => ({
	...tech,
	icon: tech.icon ?? tech.id,
	evidence: tech.evidence.map(({ kind, text, weak }) => ({
		kind,
		text,
		value: weak ? "counts half" : undefined,
	})),
});

/** A technology's logo, in its dark variant on a dark page, else its letter. */
function Logo({ tech, ready }: { tech: Tech; ready: boolean }) {
	const dark = useContext(DarkContext);
	const logos = useContext(LogosContext);
	const icon = tech.icon ?? tech.id;
	const file = dark && `${icon}-dark` in logos ? `${icon}-dark` : icon;
	const box = "w:5 h:5 fs:0";
	// a blank square until the category's logos arrive, so no letter flashes
	// first; the list draws it as a skeleton
	if (!ready) return <span aria-hidden="true" className={`${box} bg:well`} />;
	if (!(file in logos)) {
		return (
			<span
				aria-hidden="true"
				className={`${box} d:f ai:c jc:c bg:well c:hint fs:sm fw:500`}
			>
				{tech.name[0]}
			</span>
		);
	}
	return (
		<img
			src={logos[file]}
			alt=""
			width={20}
			height={20}
			loading="lazy"
			draggable={false}
			data-logo
			className={box}
		/>
	);
}

/**
 * Each category's logos, loaded the first time it comes near the screen or
 * one of its technologies is picked, and every loaded one merged into one map.
 */
function useLogos() {
	const [logos, setLogos] = useState<Record<string, string>>({});
	const [ready, setReady] = useState<Set<string>>(() => new Set());
	const asked = useRef(new Set<string>());
	const load = useCallback((category: string) => {
		if (asked.current.has(category)) return;
		asked.current.add(category);
		void logoLoaders[categories.indexOf(category)]().then((files) => {
			setLogos((current) => ({ ...current, ...files }));
			setReady((current) => new Set(current).add(category));
		});
	}, []);
	return { logos, ready, load };
}

/** A–Z, as people look a name up, ignoring case. */
const byName = (a: Tech, b: Tech) =>
	a.name.localeCompare(b.name, "en", { sensitivity: "base" });

/** Every technology, best known first, as the search predicts them. */
const BY_FAME = [...catalog].sort((a, b) => rank(a.id) - rank(b.id));

/** How many traces Prisharp looks for, as the row's grey note says it. */
const traces = (tech: Tech) =>
	tech.evidence.length === 1 ? "1 trace" : `${tech.evidence.length} traces`;

// the Add to Chrome dialog's dots: blue for what the latest release added,
// red for what only the dev build has. The rest say nothing: everyone has it.
const NEW_DOT = "bg:blue";
const DEV_DOT = "bg:red";

/** Whether it just arrived, or hasn't reached the stores yet. */
function Since({ tech }: { tech: Tech }) {
	const [color, text] = !tech.since
		? [DEV_DOT, "Dev only"]
		: tech.since === store
			? [NEW_DOT, "Newly added"]
			: [];
	// an empty one keeps the traces lined up in a column
	return (
		<span className="d:if ai:c g:2 w:28">
			{color && (
				<span
					aria-hidden="true"
					className={`d:ib w:2 h:2 br:9999 fs:0 ${color}`}
				/>
			)}
			{text}
		</span>
	);
}

/** The technology the address names, `?t=cmdk`, if it names one. */
const asked = () => {
	const id = new URLSearchParams(location.search).get("t");
	return catalog.find((tech) => tech.id === id);
};

const COUNTS = new Map(
	categories.map((category) => [
		category,
		catalog.filter((tech) => tech.category === category).length,
	]),
);

export function Technologies() {
	const { logos, ready, load } = useLogos();
	const category = useCategory();
	const [picked, setPicked] = useState<Tech>(
		() =>
			asked() ??
			catalog.filter((tech) => tech.category === category).sort(byName)[0],
	);
	// the phone's index, in a drawer of its own
	const [index, setIndex] = useState(false);
	// drawers open inside the docs, so they take its font and colors
	const [page, setPage] = useState<HTMLElement | null>(null);
	useEffect(
		() => setPage(document.querySelector<HTMLElement>("[data-docs]")),
		[],
	);

	// the list shows one category; the search finds a technology in any
	const shown = catalog
		.filter((tech) => tech.category === category)
		.sort(byName);

	// only the logos of what is on screen
	useEffect(() => load(category), [category, load]);

	// on a narrow screen the evidence opens in a sheet over the list
	const [sheet, setSheet] = useState(false);
	const pick = (tech: Tech) => {
		setPicked(tech);
		if (!matchMedia("(min-width: 64rem)").matches) setSheet(true);
	};

	// the ⌘K search names a technology in the address, `?t=cmdk`; it opens
	// that one's evidence whenever the address names a different one
	const named = useRef(new URLSearchParams(location.search).get("t"));
	useEffect(() => {
		const follow = () => {
			const id = new URLSearchParams(location.search).get("t");
			if (id === named.current) return;
			named.current = id;
			const tech = asked();
			if (tech) pick(tech);
		};
		addEventListener("popstate", follow);
		return () => removeEventListener("popstate", follow);
	});

	// a prediction moves to its technology's category and opens its evidence
	const open = (tech: Tech) => {
		show(tech.category);
		pick(tech);
	};
	const predicted = useCallback((tech: Tech) => load(tech.category), [load]);

	// the list and the evidence card are a skeleton until their logos are in
	const listed = ready.has(category);
	const card = (
		<Skeleton
			loading={!ready.has(picked.category)}
			label={`Loading ${picked.name}`}
		>
			<Proof tech={found(picked)} />
		</Skeleton>
	);

	return (
		<LogosContext.Provider value={logos}>
			<div className="d:f fd:c g:6 @lg:fd:rr @lg:ai:fs">
				<div className="d:none jc:c p:4 bw:1 bc:line bg:well @lg:d:f @lg:p:st @lg:t:6 @lg:fs:0">
					{card}
				</div>
				<Drawer
					container={page}
					open={sheet}
					onOpenChange={setSheet}
					side="bottom"
					handle
					shape="none"
					title={picked.name}
					closeLabel="Close"
				>
					<div className="d:f jc:c">{card}</div>
				</Drawer>

				<div className="d:f fd:c g:5 fg:1 min-w:0">
					<Predict
						list={BY_FAME}
						label="Search"
						placeholder={`${catalog.length} technologies`}
						logo={(tech) => (
							<Logo tech={tech} ready={ready.has(tech.category)} />
						)}
						onPredict={predicted}
						onPick={open}
					/>

					<div className="d:f ai:c jc:sb g:3">
						{/* the page's heading names the category */}
						<p className="m:0 fs:md c:hint">
							{COUNTS.get(category) === 1
								? "1 technology"
								: `${COUNTS.get(category)} technologies`}
						</p>
						{/* on wider screens the index is in the side menu */}
						<Drawer
							container={page}
							trigger="Categories"
							open={index}
							onOpenChange={setIndex}
							side="bottom"
							handle
							size="sm"
							shape="none"
							title="Categories"
							closeLabel="Close"
							className="@md:d:none"
						>
							<CategoryIndex
								current={category}
								onPick={() => setIndex(false)}
							/>
						</Drawer>
					</div>

					<Skeleton loading={!listed} label={`Loading ${category}`}>
						<ul className="m:0 p:0 sst:none d:f fd:c">
							{shown.map((tech) => {
								const here = tech.id === picked.id;
								return (
									<li key={tech.id}>
										<Button
											variant={here ? "secondary" : "ghost"}
											size="sm"
											shape="none"
											aria-pressed={here}
											onClick={() => pick(tech)}
											className={`w:100% h:auto min-h:10 py:2 g:3 jc:sb ta:l ws:n fw:400 h:bg:raised ${here ? "c:accent" : ""}`}
										>
											<span className="d:f ai:c g:3 min-w:0">
												<Logo tech={tech} ready={ready.has(tech.category)} />
												<span className="fs:sm ow:bw">{tech.name}</span>
											</span>
											<span className="d:f ai:c g:4 fs:0 c:hint">
												<Since tech={tech} />
												{/* beside the evidence card, which counts them, they crowd the row */}
												<span className="d:none w:18 ta:r @sm:d:ib @lg:d:none">
													{traces(tech)}
												</span>
											</span>
										</Button>
									</li>
								);
							})}
						</ul>
					</Skeleton>

					<Text>
						Missing one?{" "}
						<a href={REQUEST} className={LINK}>
							Request a technology
						</a>
					</Text>
				</div>
			</div>
		</LogosContext.Provider>
	);
}
