export default {
	id: "stylex",
	name: "StyleX",
	website: "https://stylexjs.com",
	npm: "@stylexjs/stylex",
	category: "CSS-in-JS",
	signals: [
		// StyleX compiles every style to an atomic class named x and a hash,
		// so its elements carry runs of them
		{
			html: /class="(?:x[0-9a-z]{5,9} ){4,}x[0-9a-z]{5,9}"/,
			label: "Runs of atomic classes like x1n2onr6",
		},
	],
};
