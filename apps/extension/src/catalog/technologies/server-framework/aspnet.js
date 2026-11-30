export default {
	id: "aspnet",
	name: "ASP.NET",
	website: "https://dotnet.microsoft.com/apps/aspnet",
	category: "Server framework",
	icon: "dotnet",
	signals: [
		{ header: ["x-aspnet-version", /([\d.]+)/] },
		{ header: ["x-aspnetmvc-version", /([\d.]+)/] },
		{ dom: "input[name='__VIEWSTATE']" },
		// IIS sends this for any page it serves, ASP.NET or not
		{ header: ["x-powered-by", /asp\.net/i], weight: 50 },
	],
};
