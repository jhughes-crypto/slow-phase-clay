import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mugs-C_CzEnyV.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var img = (id) => `/mugs/${id}.jpg`;
/**
* Ten one-of-a-kind wheel-thrown mugs. Each has two photos (both sides).
* Prices $30–$45 in $5 steps from size, decoration, and handle complexity.
*/
var mugs = [
	{
		id: "sakura-whisper",
		name: "Sakura Whisper",
		price: 35,
		category: "floral",
		tagline: "Blush branches on soft cream clay",
		description: "Delicate pink blossom sprays wind around a pale, wheel-thrown body. Thin brown stems and soft petal clusters keep the surface quiet and airy — a daily mug with spring in every pour.",
		size: "12 oz · standard cup",
		techniques: [
			"Wheel thrown",
			"Underglaze painting",
			"Clear glaze"
		],
		images: [img("E357B8B2-D88F-4823-BFC2-A6BC3B8F0697"), img("11BC4B5E-171A-4BB8-AFEE-2ECA0B5DF52B")],
		complexity: {
			size: "standard",
			decoration: "delicate",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "blush-cascade",
		name: "Blush Cascade",
		price: 40,
		category: "floral",
		tagline: "Waving vines of dusty pink leaves",
		description: "Layered pink leaflets ride flowing brown vines that wrap the full circumference. A double band near the rim frames the dense botanical field — more ink work, more rhythm, more presence in the hand.",
		size: "14 oz · generous cup",
		techniques: [
			"Wheel thrown",
			"Banded underglaze",
			"Clear glaze"
		],
		images: [img("C0672FC7-1194-49E2-BE03-CEECAC2BD5C6"), img("F78EC904-AC9F-4193-B7CD-FA0199ECF7CB")],
		complexity: {
			size: "generous",
			decoration: "detailed",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "carved-peaks",
		name: "Carved Peaks",
		price: 45,
		category: "landscape",
		tagline: "Relief mountains under scroll clouds",
		description: "Deeply carved ridgelines step down into indigo glaze while the upper body stays misty white. Raised cloud scrolls float above the range. Sculpted surface plus an ornate handle make this the studio’s most labor-intensive piece.",
		size: "14 oz · generous cup",
		techniques: [
			"Wheel thrown",
			"Carved relief",
			"Dipped indigo",
			"Clear glaze"
		],
		images: [img("F64081B1-C0CA-4D54-AC7E-8109E52BE271"), img("2D56C68B-AD12-4DC8-82D7-B723FB5EE0B7")],
		complexity: {
			size: "generous",
			decoration: "sculpted",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "monstera-grove",
		name: "Monstera Grove",
		price: 40,
		category: "botanical",
		tagline: "Fenestrated greens and fan leaves",
		description: "Broad monstera and ginkgo-like fans stack in layered greens with careful vein work. The handle carries a thumb rest and tail flourish — a houseplant mug for people who notice the leaves.",
		size: "13 oz · standard cup",
		techniques: [
			"Wheel thrown",
			"Underglaze wash",
			"Line work",
			"Clear glaze"
		],
		images: [img("61AB2FD7-9F26-4CEF-8881-6650AD4C8D63"), img("A35E4914-11C4-47A0-ADBE-5D53397F9E5E")],
		complexity: {
			size: "standard",
			decoration: "detailed",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "autumn-canopy",
		name: "Autumn Canopy",
		price: 35,
		category: "botanical",
		tagline: "Maple fans and soft ferns",
		description: "One face holds maple silhouettes in moss and amber; the other settles into airy green compound leaves. Quiet glaze, hand-drawn outlines, and an ornate handle keep it ready for long autumn mornings.",
		size: "12 oz · standard cup",
		techniques: [
			"Wheel thrown",
			"Multi-color underglaze",
			"Clear glaze"
		],
		images: [img("A2152729-F2E5-45C4-892C-B3EF4613737D"), img("B741CD64-3790-4EA2-AB3A-2C169109B3AD")],
		complexity: {
			size: "standard",
			decoration: "delicate",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "harbor-town",
		name: "Harbor Town",
		price: 45,
		category: "cityscape",
		tagline: "Painted rooftops under a blue sky",
		description: "A full narrative wrap: peaked roofs, lit windows, a climbing tree, and green hills against a brushed blue sky. Multi-color scene painting at this density is rare in the kiln — a small mural you can hold.",
		size: "14 oz · generous cup",
		techniques: [
			"Wheel thrown",
			"Scene painting",
			"Colored underglazes",
			"Clear glaze"
		],
		images: [img("49CB7138-8655-4EE6-AF9A-BCA61BD5B4F6"), img("67F4BC88-617A-4E2F-B068-25E734028A3D")],
		complexity: {
			size: "generous",
			decoration: "detailed",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "tropic-path",
		name: "Tropic Path",
		price: 40,
		category: "botanical",
		tagline: "Banana fronds and sun-washed greens",
		description: "Long banana leaves and fenestrated monstera climb a warm clay body, with soft peach accents on the reverse. Dense tropical coverage without feeling crowded — greenhouse energy for your desk.",
		size: "13 oz · standard cup",
		techniques: [
			"Wheel thrown",
			"Layered underglaze",
			"Clear glaze"
		],
		images: [img("10786E3E-3F8D-433B-A412-758E9FC83FD3"), img("5F94A54F-8B83-42F3-AD57-4F8D866771BF")],
		complexity: {
			size: "standard",
			decoration: "detailed",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "ridge-line",
		name: "Ridge Line",
		price: 45,
		category: "landscape",
		tagline: "Contour mountains, quiet clouds",
		description: "Topographic carving fills the lower half in deep blue; cloud outlines drift on the pale upper band. A sturdy rounded handle and heavy surface work put this with the studio’s highest-complexity pieces.",
		size: "14 oz · generous cup",
		techniques: [
			"Wheel thrown",
			"Contour carving",
			"Indigo wash",
			"Clear glaze"
		],
		images: [img("4997A7A3-761B-49C9-BE89-6D08EEA2B025"), img("4850F046-20A5-47DD-A81D-7355884ED2EA")],
		complexity: {
			size: "generous",
			decoration: "sculpted",
			handle: "classic"
		},
		inStock: 1
	},
	{
		id: "wisteria-trail",
		name: "Wisteria Trail",
		price: 35,
		category: "floral",
		tagline: "Cascading pink leaflets on pale glaze",
		description: "Airy sprays of rose-pink leaflets fall from thin brown stems. A single horizontal band near the rim steadies the composition. Light decoration, graceful silhouette, easy everyday clay.",
		size: "12 oz · standard cup",
		techniques: [
			"Wheel thrown",
			"Underglaze painting",
			"Clear glaze"
		],
		images: [img("EFFE511E-5795-41F4-9E68-D8BB1E7032D2"), img("D02E4A08-CFA5-4C06-9841-3A5FBAB2C56A")],
		complexity: {
			size: "standard",
			decoration: "delicate",
			handle: "ornate"
		},
		inStock: 1
	},
	{
		id: "canopy-green",
		name: "Canopy Green",
		price: 40,
		category: "botanical",
		tagline: "Palm fronds and forest understory",
		description: "Broad palm-like blades stretch across one side; the reverse mixes monstera, ferns, and a soft blush accent. Full botanical wrap with careful outlining — a quiet jungle on clay.",
		size: "13 oz · standard cup",
		techniques: [
			"Wheel thrown",
			"Botanical underglaze",
			"Clear glaze"
		],
		images: [img("584A5E9D-ADE6-401A-A826-21BEE9259326"), img("192AF6A2-4CF9-4FE0-8DFE-0FF67D612890")],
		complexity: {
			size: "standard",
			decoration: "detailed",
			handle: "ornate"
		},
		inStock: 1
	}
];
var categories = [
	{
		id: "all",
		label: "All pieces"
	},
	{
		id: "floral",
		label: "Floral"
	},
	{
		id: "botanical",
		label: "Botanical"
	},
	{
		id: "landscape",
		label: "Landscape"
	},
	{
		id: "cityscape",
		label: "Cityscape"
	}
];
function getMug(id) {
	return mugs.find((m) => m.id === id);
}
function formatPrice(n) {
	return `$${n}`;
}
//#endregion
export { mugs as a, getMug as i, cn as n, formatPrice as r, categories as t };
