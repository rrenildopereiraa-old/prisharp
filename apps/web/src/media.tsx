import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import Button from "@/components/ui/button";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TooltipProvider } from "@/components/tooltip";
import { LOGOS, MEDIA } from "@/media-kit";
import "./styles.css";

const address = (file: string) => `${location.origin}/media/${file}`;

const DATE = new Intl.DateTimeFormat("en", {
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

/** A button that copies, and says so for a moment. */
function Copy({ text, label }: { text: string; label: string }) {
	const [done, setDone] = useState(false);
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			onClick={() => {
				void navigator.clipboard.writeText(text).then(() => {
					setDone(true);
					setTimeout(() => setDone(false), 1500);
				});
			}}
		>
			{done ? "Copied" : label}
		</Button>
	);
}

/** Saves the file, rather than opening it. */
function Download({ file }: { file: string }) {
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			render={<a href={`/media/${file}`} download />}
			nativeButton={false}
		>
			Download
		</Button>
	);
}

const NAME =
	"ff:sans fw:400 fs:xl lh:1 c:label td:none h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/**
 * One file on a row of its own: its name, which opens it, what it is, its
 * post, and the buttons. Nothing is previewed, so the page stays light however
 * many files it lists.
 */
function Row({
	file,
	title,
	meta,
	text,
	post,
}: {
	file: string;
	title: string;
	meta: string;
	text?: string;
	post?: string;
}) {
	return (
		<li className="d:f fd:c g:3 py:5 bbw:1 bbc:line @md:fd:r @md:ai:c @md:g:8">
			<div className="d:f fd:c g:1 fs:0 @md:w:64">
				<a
					href={`/media/${file}`}
					target="_blank"
					rel="noreferrer"
					className={NAME}
				>
					{title}
				</a>
				<span className="fs:xs c:hint">{meta}</span>
			</div>
			<p
				className={`m:0 fg:1 min-w:0 fs:xs lh:5 ${post ? "c:label" : "c:hint"}`}
			>
				{post ?? text}
			</p>
			<div className="d:f fw:w g:2 fs:0">
				{post && <Copy text={post} label="Copy post" />}
				<Copy text={address(file)} label="Copy link" />
				<Download file={file} />
			</div>
		</li>
	);
}

const LIST = "m:0 p:0 lst:none btw:1 btc:line";

function Section({
	title,
	text,
	children,
}: {
	title: string;
	text: string;
	children: ReactNode;
}) {
	return (
		<section className="d:f fd:c g:6">
			<header className="d:f fd:c g:2">
				<h2 className="m:0 ff:mono fs:sm fw:500">{title}</h2>
				<p className="m:0 fs:xs c:hint lh:5 max-w:160">{text}</p>
			</header>
			{children}
		</section>
	);
}

function MediaPage() {
	return (
		<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:sm s::bg:accent/25 s::c:label">
			<Band>
				<Header />
			</Band>
			<main className="d:f fd:c fg:1">
				<Band grow>
					<article className="d:f fd:c g:12 py:10 px:4 @md:py:14 @md:px:8">
						<header className="d:f fd:c g:3 max-w:160">
							<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
								Media
							</h1>
							<p className="m:0 fs:xs c:hint lh:5">
								Images, videos and logos for sharing Prisharp, free to use in a
								post, an article or a talk. Each one comes with a short post you
								can copy, and every screenshot is the real extension.
							</p>
						</header>

						<Section
							title="Images and videos"
							text="Newest first. Click a name to open the file. Its link stays the same, so it can be attached from a scheduler."
						>
							<ul className={LIST}>
								{MEDIA.map((item) => (
									<Row
										key={item.file}
										file={item.file}
										title={item.title}
										meta={`${item.kind === "video" ? "Video" : "Image"} · ${DATE.format(new Date(item.added))}`}
										text={item.description}
										post={item.post}
									/>
								))}
							</ul>
						</Section>

						<Section
							title="Logos"
							text="The mark and the full logo, each for light and for dark backgrounds. Please keep their colors and proportions."
						>
							<ul className={LIST}>
								{LOGOS.map((logo) => (
									<Row
										key={logo.file}
										file={logo.file}
										title={logo.title}
										meta={`${logo.file.endsWith(".svg") ? "SVG" : "PNG"} · for ${logo.on} backgrounds`}
									/>
								))}
							</ul>
						</Section>
					</article>
				</Band>
			</main>
			<Band last>
				<Footer />
			</Band>
		</div>
	);
}

createRoot(document.getElementById("root") as HTMLElement).render(
	<StrictMode>
		<TooltipProvider>
			<MediaPage />
		</TooltipProvider>
	</StrictMode>,
);
