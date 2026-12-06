export default {
	id: "pathfactory",
	name: "PathFactory",
	website: "https://www.pathfactory.com",
	category: "Analytics",
	// its content tracker and recommendations
	signals: [
		{
			resource:
				/\/\/cdn-app\.pathfactory\.com\/(?:production\/jukebox|libraries\/tracker\/)/,
		},
	],
};
