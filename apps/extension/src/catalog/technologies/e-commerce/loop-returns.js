export default {
	id: "loop-returns",
	name: "Loop Returns",
	website: "https://www.loopreturns.com",
	category: "E-commerce",
	// the shop's returns portal, which Loop hosts on its own domain
	signals: [{ dom: "a[href*='.loopreturns.com/']" }],
};
