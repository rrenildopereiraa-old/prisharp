export default {
	id: "stimulus",
	name: "Stimulus",
	website: "https://stimulus.hotwired.dev",
	npm: "@hotwired/stimulus",
	category: "UI framework",
	signals: [
		{
			script: /Stimulus (\d+\.\d+\.\d+)\s+Copyright © \d{4} Basecamp/,
			label: "Stimulus banner",
		},
		// one of its errors, since 3.0
		{
			script: /Stimulus couldn't find a matching outlet\s+element/,
			label: "Stimulus outlet error",
		},
		// the Application the Rails generator puts on window
		{ js: "Stimulus.router" },
		// its action syntax: event->controller#method
		{ dom: "[data-action*='->'][data-action*='#']" },
	],
};
