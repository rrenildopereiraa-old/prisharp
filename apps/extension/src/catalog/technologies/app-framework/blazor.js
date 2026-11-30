export default {
	id: "blazor",
	name: "Blazor",
	website: "https://dotnet.microsoft.com/apps/aspnet/web-apps/blazor",
	category: "App framework",
	signals: [
		{ resource: /\/_framework\/blazor\.(?:web|webassembly|server)\.js/ },
		{ js: "Blazor" },
	],
};
