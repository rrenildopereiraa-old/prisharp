export default {
	id: "livewire",
	name: "Livewire",
	website: "https://livewire.laravel.com",
	category: "Server framework",
	implies: ["laravel"],
	signals: [{ js: "Livewire" }, { attrPrefix: "wire:", weight: 50 }],
};
