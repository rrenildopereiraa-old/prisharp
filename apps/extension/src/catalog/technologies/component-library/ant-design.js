export default {
	id: "ant-design",
	name: "Ant Design",
	website: "https://ant.design",
	npm: "antd",
	icon: "antdesign",
	category: "Component library",
	implies: ["react"],
	signals: [
		// the style tags its CSS-in-JS writes
		{ dom: "style[data-css-hash]" },
		{
			classes: [
				"ant-btn",
				"ant-layout",
				"ant-typography",
				"ant-space",
				"ant-input",
				"ant-menu",
				"ant-card",
				"ant-select",
				"ant-table",
				"ant-modal",
				"ant-form",
				"ant-dropdown",
			],
			min: 2,
		},
	],
};
