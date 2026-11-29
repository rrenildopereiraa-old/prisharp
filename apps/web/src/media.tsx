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

/** Copies a file's link, and says so for a moment. */
function CopyLink({ file }: { file: string }) {
	const [done, setDone] = useState(false);
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			onClick={() => {
				void navigator.clipboard.writeText(address(file)).then(() => {
					setDone(true);
					setTimeout(() => setDone(false), 1500);
				});
			}}
		>
			{done ? "Copied" : "Copy link"}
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
	"ff:sans fw:400 fs:xxl lh:1 c:label td:none h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

const ROW =
	"d:f fd:c g:3 py:5 bbw:1 bbc:line @md:fd:r @md:ai:c @md:jc:sb @md:g:8";

const LIST = "m:0 p:0 lst:none btw:1 btc:line";

/** A file's name, which opens it, and what it is under it. */
function Name({
	href,
	title,
	meta,
}: {
	href: string;
	title: string;
	meta: string;
}) {
	return (
		<div className="d:f fd:c g:1 min-w:0">
			<a href={href} target="_blank" rel="noreferrer" className={NAME}>
				{title}
			</a>
			<span className="fs:sm c:hint">{meta}</span>
		</div>
	);
}

/** The two buttons for one file, with what it's for in front when it has a twin. */
function Actions({ file, label }: { file: string; label?: string }) {
	return (
		<div className="d:f ai:c g:2">
			{label && <span className="w:12 fs:sm c:hint">{label}</span>}
			<CopyLink file={file} />
			<Download file={file} />
		</div>
	);
}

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
				<h2 className="m:0 ff:mono fs:md fw:500">{title}</h2>
				<p className="m:0 fs:sm c:hint lh:5 max-w:160">{text}</p>
			</header>
			{children}
		</section>
	);
}

function MediaPage() {
	return (
		<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label">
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
							<p className="m:0 fs:sm c:hint lh:5">
								Images, videos and logos for sharing Prisharp, free to use in a
								post, an article or a talk. Every screenshot is the real
								extension.
							</p>
						</header>

						<Section
							title="Images and videos"
							text="Newest first. Click a name to open the file. Its link stays the same, so it can be attached from a scheduler."
						>
							<ul className={LIST}>
								{MEDIA.map((item) => (
									<li key={item.file} className={ROW}>
										<Name
											href={`/media/${item.file}`}
											title={item.title}
											meta={`${item.kind === "video" ? "Video" : "Image"} · ${DATE.format(new Date(item.added))}`}
										/>
										<Actions file={item.file} />
									</li>
								))}
							</ul>
						</Section>

						<Section
							title="Logos"
							text="The full logo and the mark, each for light and for dark backgrounds. Please keep their colors and proportions."
						>
							<ul className={LIST}>
								{LOGOS.map((logo) => (
									<li key={logo.title} className={ROW}>
										<Name
											href={`/media/${logo.light}`}
											title={logo.title}
											meta={logo.format}
										/>
										<div className="d:f fd:c g:2 @lg:fd:r @lg:g:6">
											<Actions file={logo.light} label="Light" />
											<Actions file={logo.dark} label="Dark" />
										</div>
									</li>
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
