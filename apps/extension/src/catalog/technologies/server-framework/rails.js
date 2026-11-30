export default {
	id: "rails",
	name: "Ruby on Rails",
	website: "https://rubyonrails.org",
	category: "Server framework",
	signals: [
		// the name Rails gives its CSRF token, in the tag csrf_meta_tags
		// writes; Laravel and Phoenix write only the token
		{ meta: ["csrf-param", /^authenticity_token$/] },
		// where Active Storage serves uploaded files from
		{ resource: /\/rails\/active_storage\// },
		// what rails-ujs sets once it starts
		{ js: "_rails_loaded" },
	],
};
