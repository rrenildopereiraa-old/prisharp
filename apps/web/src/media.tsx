import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import Button from "@/components/ui/button";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TooltipProvider } from "@/components/tooltip";
import { LOGOS, MEDIA, type Logo, type Media } from "@/media-kit";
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

function Preview({ item }: { item: Media }) {
	const src = `/media/${item.file}`;
	return item.kind === "video" ? (
		<video
			src={src}
			controls
			muted
			playsInline
			preload="metadata"
			aria-label={item.description}
			className="d:b w:100% h:auto bg:well"
		/>
	) : (
		<img
			src={src}
			alt={item.description}
			loading="lazy"
			className="d:b w:100% h:auto bg:well"
		/>
	);
}

function Item({ item }: { item: Media }) {
	return (
		<li className="d:f fd:c g:4 min-w:0">
			<div className="bw:1 bc:line o:h">
				<Preview item={item} />
			</div>
			<div className="d:f fd:c g:1">
				<h2 className="m:0 ff:sans fw:400 fs:xxl lh:1">{item.title}</h2>
				<p className="m:0 fs:xs c:hint">
					{item.kind === "video" ? "Video" : "Image"} ·{" "}
					{DATE.format(new Date(item.added))}
				</p>
			</div>
			<p className="m:0 fs:xs c:hint lh:5">{item.description}</p>
			<figure className="d:f fd:c g:2 m:0 p:4 bg:well">
				<figcaption className="fs:xs c:hint">Post</figcaption>
				<blockquote className="m:0 fs:sm lh:5">{item.post}</blockquote>
			</figure>
			<div className="d:f fw:w g:2">
				<Copy text={item.post} label="Copy post" />
				<Copy text={address(item.file)} label="Copy link" />
				<Download file={item.file} />
			</div>
		</li>
	);
}

function LogoTile({ logo }: { logo: Logo }) {
	const dark = logo.on === "dark";
	return (
		<li className="d:f fd:c g:3 min-w:0">
			<div
				className={`d:f ai:c jc:c h:40 p:6 bw:1 ${dark ? "bg:black bc:black" : "bg:white bc:line"}`}
			>
				<img
					src={`/media/${logo.file}`}
					alt={logo.title}
					className="d:b max-w:100% max-h:16"
				/>
			</div>
			<p className="m:0 fs:xs c:hint">{logo.title}</p>
			<div className="d:f fw:w g:2">
				<Copy text={address(logo.file)} label="Copy link" />
				<Download file={logo.file} />
			</div>
		</li>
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
							text="Newest first. The link to each file stays the same, so it can be attached from a scheduler."
						>
							<ul className="d:g g:10 m:0 p:0 lst:none @md:gtc:2">
								{MEDIA.map((item) => (
									<Item key={item.file} item={item} />
								))}
							</ul>
						</Section>

						<Section
							title="Logos"
							text="The mark and the full logo, each for light and for dark backgrounds. Please keep their colors and proportions."
						>
							<ul className="d:g g:6 m:0 p:0 lst:none @sm:gtc:2 @lg:gtc:4">
								{LOGOS.map((logo) => (
									<LogoTile key={logo.file} logo={logo} />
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
