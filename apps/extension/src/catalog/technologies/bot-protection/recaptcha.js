export default {
	id: "recaptcha",
	name: "reCAPTCHA",
	website: "https://developers.google.com/recaptcha",
	icon: "googlesignin",
	category: "Bot protection",
	brand: "google",
	// only its script: hCaptcha defines window.grecaptcha too. Google's ad
	// tags open its api2/aframe on their own, on sites with no reCAPTCHA.
	signals: [
		{
			resource:
				/(?:google\.com|recaptcha\.net)\/recaptcha\/(?!api2\/aframe)|gstatic\.com\/recaptcha\//,
		},
	],
};
