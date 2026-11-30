export default {
	id: "recaptcha",
	name: "reCAPTCHA",
	website: "https://developers.google.com/recaptcha",
	icon: "googlesignin",
	category: "Bot protection",
	// only its script: hCaptcha defines window.grecaptcha too
	signals: [
		{
			resource:
				/(?:google\.com|recaptcha\.net)\/recaptcha\/|gstatic\.com\/recaptcha\//,
		},
	],
};
