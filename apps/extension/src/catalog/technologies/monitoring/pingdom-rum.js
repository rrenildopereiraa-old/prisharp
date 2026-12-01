export default {
	id: "pingdom-rum",
	name: "Pingdom RUM",
	website: "https://www.pingdom.com",
	category: "Monitoring",
	icon: "pingdom",
	signals: [
		{
			resource: /\/\/rum-static\.pingdom\.net\/(?:prum\.min|pa-[0-9a-f]+)\.js/,
		},
		// each beacon says which version of the script sent it
		{
			resource:
				/\/\/rum-collector(?:-\d+)?\.pingdom\.net\/img\/beacon\.gif\?(?:[^#]*&)?v=(\d+\.\d+\.\d+)/,
		},
	],
};
