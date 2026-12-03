import { useEffect, useRef, useState } from "react";
import { Command } from "cmdk";
import { catalog } from "virtual:catalog/all";
import { categoryCounts } from "virtual:catalog";
import { slug } from "@/docs/category";
import { categoryIcon, PAGE_ICONS } from "@/docs/icons";
import { PAGES } from "@/docs/layout";
import { matches, predict } from "@/docs/search";
import { rank } from "@/famous";

/** Every technology, best known first, as the docs' search predicts them. */
const BY_FAME = [...catalog].sort((a, b) => rank(a.id) - rank(b.id));

/** How many technologies it lists at most, so a letter doesn't draw hundreds. */
const MOST = 12;

const TECHNOLOGIES = "/docs/technologies/";

/**
 * Goes to a docs address: in place inside the docs, which follow the address
 * on popstate, and as a new page from anywhere else.
 */
function visit(url: string) {
	if (!location.pathname.startsWith("/docs/")) {
		location.href = url;
		return;
	}
	history.pushState(null, "", url);
	dispatchEvent(new PopStateEvent("popstate"));
	scrollTo({ top: 0 });
}

/** A group's heading, in its own element so the group's items keep their look. */
const heading = (text: string) => (
	<span className="d:b px:2 pt:3 pb:1 c:hint fs:xs fw:500">{text}</span>
);

const ITEM =
	"d:f ai:c g:3 py:2 px:2 fs:sm c:label cur:p us:none ow:bw chosen:bg:well chosen:c:accent";

export function CommandList({ onDone }: { onDone: () => void }) {
	const [query, setQuery] = useState("");
	// the dialog focuses itself as it opens, so the field takes focus after it
	const input = useRef<HTMLInputElement>(null);
	useEffect(() => {
		const frame = requestAnimationFrame(() => input.current?.focus());
		return () => cancelAnimationFrame(frame);
	}, []);
	const go = (url: string) => {
		onDone();
		visit(url);
	};

	const pages = PAGES.filter((page) => matches(page.title, query));
	const categories = query
		? categoryCounts.filter(([name]) => matches(name, query))
		: [];
	const technologies = predict(BY_FAME, query).slice(0, MOST);

	return (
		<Command
			label="Search the docs and technologies"
			shouldFilter={false}
			loop
			className="d:f fd:c g:3"
		>
			<Command.Input
				ref={input}
				value={query}
				onValueChange={setQuery}
				placeholder={`${catalog.length} technologies and the docs`}
				className="w:100% h:9 px:3 bw:1 bc:rim bg:paper c:label ff:mono fs:sm os:none f:bc:focus p::c:hint"
			/>
			<Command.List className="max-h:80 oy:auto os:none">
				<Command.Empty className="py:6 ta:c fs:sm c:hint">
					Nothing by that name. Prisharp may not detect it yet.
				</Command.Empty>
				{pages.length > 0 && (
					<Command.Group heading={heading("Docs")}>
						{pages.map((page) => {
							const Icon = PAGE_ICONS[page.href];
							return (
								<Command.Item
									key={page.href}
									value={page.href}
									onSelect={() => go(page.href)}
									className={ITEM}
								>
									<Icon aria-hidden="true" className="fs:0 w:4 h:4 c:hint" />
									{page.title}
								</Command.Item>
							);
						})}
					</Command.Group>
				)}
				{categories.length > 0 && (
					<Command.Group heading={heading("Categories")}>
						{categories.map(([name, count]) => {
							const Icon = categoryIcon(name);
							return (
								<Command.Item
									key={name}
									value={`category ${name}`}
									onSelect={() => go(`${TECHNOLOGIES}#${slug(name)}`)}
									className={ITEM}
								>
									<Icon aria-hidden="true" className="fs:0 w:4 h:4 c:hint" />
									<span className="fg:1">{name}</span>
									<span className="c:hint fs:xs">{count}</span>
								</Command.Item>
							);
						})}
					</Command.Group>
				)}
				{technologies.length > 0 && (
					<Command.Group heading={heading("Technologies")}>
						{technologies.map(({ tech }) => (
							<Command.Item
								key={tech.id}
								value={`technology ${tech.id}`}
								onSelect={() =>
									go(`${TECHNOLOGIES}?t=${tech.id}#${slug(tech.category)}`)
								}
								className={ITEM}
							>
								<span className="fg:1">{tech.name}</span>
								<span className="c:hint fs:xs ws:nw">{tech.category}</span>
							</Command.Item>
						))}
					</Command.Group>
				)}
			</Command.List>
		</Command>
	);
}
