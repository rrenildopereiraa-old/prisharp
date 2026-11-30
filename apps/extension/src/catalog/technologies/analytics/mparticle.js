export default {
	id: "mparticle",
	name: "mParticle",
	website: "https://www.mparticle.com",
	category: "Analytics",
	signals: [
		{
			resource: /\/\/jssdkcdns?\.mparticle\.com\/js\/v2\/[\w-]+\/mparticle\.js/,
		},
		{ js: "mParticle.Identity" },
	],
};
