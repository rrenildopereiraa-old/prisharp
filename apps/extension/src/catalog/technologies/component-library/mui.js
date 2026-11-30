export default {
	id: "mui",
	name: "MUI",
	website: "https://mui.com",
	npm: "@mui/material",
	category: "Component library",
	implies: ["react"],
	signals: [
		{
			classes: [
				"MuiButtonBase-root",
				"MuiButton-root",
				"MuiSvgIcon-root",
				"MuiTypography-root",
				"MuiPaper-root",
				"MuiBox-root",
				"MuiStack-root",
				"MuiContainer-root",
			],
			min: 1,
		},
	],
};
