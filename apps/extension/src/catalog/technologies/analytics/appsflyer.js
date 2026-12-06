export default {
	id: "appsflyer",
	name: "AppsFlyer",
	website: "https://www.appsflyer.com",
	category: "Analytics",
	// its web SDK, and the script that sends visitors to the app
	signals: [
		{
			resource:
				/\/\/websdk\.appsflyer(?:sdk)?\.com\/|\/\/onelinksmartscript\.appsflyer\.com\//,
		},
	],
};
