// Screenshot only: read the tab named in ?tab= instead of the popup's own.
const want = new URLSearchParams(location.search).get("tab");
if (want) {
	const query = chrome.tabs.query.bind(chrome.tabs);
	chrome.tabs.query = async (q) => {
		if (q.active && q.currentWindow) {
			const all = await query({});
			return all.filter((t) => t.url && t.url.includes(want)).slice(0, 1);
		}
		return query(q);
	};
}
