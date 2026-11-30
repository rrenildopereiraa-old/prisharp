import { test } from "vite-plus/test";
import { finds } from "../helpers.js";

test("comments, hiring, events, search, monitoring and accessibility", () => {
	const r = (name, url) => ({ name, page: { resources: [url] } });
	finds([
		r("Disqus", "https://thegatewaypundit.disqus.com/embed.js"),
		r("Disqus", "https://scotthyoungblog.disqus.com/count.js"),
		r("giscus", "https://giscus.app/client.js"),
		{ name: "giscus", page: { dom: { "iframe.giscus-frame|": true } } },
		r("utterances", "https://utteranc.es/client.js"),
		r("OpenWeb", "https://launcher.spot.im/spot/sp_f76RE06N"),
		r("Viafoura", "https://cdn.viafoura.net/entry/index.js"),
		r(
			"Coral",
			"https://theverge.coral.coralproject.net/api/story/active.js?siteID=1ba90103",
		),
		r("Greenhouse", "https://job-boards.greenhouse.io/grafanalabs/"),
		r(
			"Greenhouse",
			"https://api.greenhouse.io/v1/boards/scaleai/jobs?content=true",
		),
		r(
			"Greenhouse",
			"https://boards-api.greenhouse.io/v1/boards/hackerrank/departments?render_as=list",
		),
		{
			name: "Greenhouse",
			page: { url: "https://job-boards.greenhouse.io/vtex" },
		},
		r("Lever", "https://api.lever.co/v0/postings/olo?mode=json"),
		r("Lever", "https://jobs.lever.co/mindtickle"),
		{ name: "Lever", page: { url: "https://jobs.lever.co/popsockets" } },
		r("Ashby", "https://jobs.ashbyhq.com/Kustomer/embed"),
		r(
			"Workable",
			"https://apply.workable.com/api/v1/widget/accounts/250461?origin=embed",
		),
		{ name: "Workable", page: { url: "https://apply.workable.com/withings/" } },
		r(
			"SmartRecruiters",
			"https://www.smartrecruiters.com/job-api/public/search/widgets/PaperCutSoftware/postings?offset=0",
		),
		r(
			"Teamtailor",
			"https://assets-aws.teamtailor-cdn.com/assets/careersite-6e75a45a.js",
		),
		r("Eventbrite", "https://www.eventbrite.com/static/widgets/eb_widgets.js"),
		r("Unbxd", "https://d21gpk1vhmjuf5.cloudfront.net/unbxdAnalytics.js"),
		{ name: "Unbxd", page: { js: { UnbxdSiteName: true } } },
		{ name: "AppDynamics", page: { js: { "adrum-config.appKey": true } } },
		{
			name: "AppDynamics",
			version: "23.10.0",
			page: {
				resources: ["https://cdn.appdynamics.com/adrum/adrum-23.10.0.4353.js"],
			},
		},
		{ name: "Recite Me", page: { js: { _createReciteButton: true } } },
	]);
});
