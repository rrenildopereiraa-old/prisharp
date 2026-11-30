export default {
	id: "drupal",
	name: "Drupal",
	website: "https://www.drupal.org",
	category: "CMS",
	// Backdrop, a fork of Drupal 7, can answer to Drupal's name too
	unless: [{ js: "Backdrop.behaviors" }],
	signals: [
		// the major version, which Drupal writes to both
		{ meta: ["generator", /^Drupal (\d+)/] },
		{ header: ["x-generator", /^Drupal (\d+)/] },
		{ header: ["x-drupal-cache", /./] },
		{ header: ["x-drupal-dynamic-cache", /./] },
		{ js: "drupalSettings" },
		{ js: "Drupal.behaviors" },
		// what its form builder sets on each field, since Drupal 8
		{ dom: "[data-drupal-selector]" },
	],
};
