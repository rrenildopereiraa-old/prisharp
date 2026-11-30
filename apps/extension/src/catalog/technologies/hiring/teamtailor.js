export default {
	id: "teamtailor",
	name: "Teamtailor",
	website: "https://www.teamtailor.com",
	category: "Hiring",
	// a career site Teamtailor hosts, often under the company's own address
	signals: [
		{
			resource: /\/\/assets(?:-aws)?\.teamtailor-cdn\.com\/assets\/careersite-/,
		},
	],
};
