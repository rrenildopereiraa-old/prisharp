export default {
	id: "photoswipe",
	name: "PhotoSwipe",
	website: "https://photoswipe.com",
	npm: "photoswipe",
	category: "UI widget",
	signals: [
		// PhotoSwipe 5, its core and its lightbox
		{
			script:
				/PhotoSwipe(?: Lightbox)? (\d+\.\d+\.\d+) - https:\/\/photoswipe\.com/,
			label: "PhotoSwipe 5 banner",
		},
		// PhotoSwipe 4
		{
			script: /PhotoSwipe - v(\d+\.\d+\.\d+) - /,
			label: "PhotoSwipe 4 banner",
		},
		{ js: "PhotoSwipeUI_Default" },
		{ js: "PhotoSwipeLightbox" },
		// the sizes PhotoSwipe 5 needs on each link it opens, and the
		// template PhotoSwipe 4 needs in the page
		{ dom: "a[data-pswp-width], .pswp .pswp__scroll-wrap" },
	],
};
