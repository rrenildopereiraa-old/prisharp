export default {
	id: "typeform",
	name: "Typeform",
	website: "https://www.typeform.com",
	category: "Forms & scheduling",
	signals: [
		{ js: "tf.createSidetab" },
		{ resource: /\/\/embed\.typeform\.com\/next\/embed\.js/ },
	],
};
