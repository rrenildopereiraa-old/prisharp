export default {
	id: "jquery-migrate",
	name: "jQuery Migrate",
	website: "https://github.com/jquery/jquery-migrate",
	npm: "jquery-migrate",
	category: "JS library",
	brand: "jquery",
	icon: "jquery",
	implies: ["jquery"],
	signals: [{ js: "jQuery.migrateVersion", version: true }],
};
