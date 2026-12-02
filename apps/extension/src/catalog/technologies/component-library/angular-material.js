export default {
	id: "angular-material",
	name: "Angular Material",
	website: "https://material.angular.dev",
	npm: "@angular/material",
	category: "Component library",
	brand: "angular",
	implies: ["angular"],
	signals: [
		{ css: /--mat-sys-[a-z-]+:/ },
		{
			classes: [
				"mat-mdc-button",
				"mat-mdc-icon-button",
				"mat-mdc-form-field",
				"mat-mdc-card",
				"mat-mdc-tab",
				"mat-mdc-list",
				"mat-mdc-chip",
				"mat-mdc-menu-panel",
			],
			min: 1,
		},
	],
};
