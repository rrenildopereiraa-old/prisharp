export default {
	id: "genesys",
	name: "Genesys Cloud",
	website: "https://www.genesys.com/genesys-cloud",
	category: "Customer support",
	// the messenger bootstrap, from the region the site's account is in
	signals: [
		{
			resource:
				/\/\/apps\.(?:[\w-]+\.)?(?:pure\.cloud|mypurecloud\.(?:com|ie|de|jp)(?:\.au)?)\/genesys-bootstrap\//,
		},
	],
};
