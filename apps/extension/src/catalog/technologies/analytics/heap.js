export default {
	id: "heap",
	name: "Heap",
	website: "https://www.heap.io",
	category: "Analytics",
	signals: [
		// the project id its snippet hands the library
		{ js: "heap.appid" },
		{
			resource: /cdn\.(?:us\.|eu\.)?heap-api\.com\/|cdn\.heapanalytics\.com\//,
		},
	],
};
