export default {
	id: "wordpress-vip",
	name: "WordPress VIP",
	website: "https://wpvip.com",
	category: "Hosting platform",
	implies: ["wordpress"],
	signals: [{ header: ["x-powered-by", /WordPress VIP/] }],
};
