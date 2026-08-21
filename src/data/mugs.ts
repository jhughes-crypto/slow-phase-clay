export type MugCategory =
  | "floral"
  | "landscape"
  | "botanical"
  | "cityscape";

export type Mug = {
  id: string;
  name: string;
  price: number;
  category: MugCategory;
  tagline: string;
  description: string;
  size: string;
  techniques: string[];
  /** Two sides usually; some wrap pieces include a third studio view. */
  images: string[];
  complexity: {
    size: "standard" | "generous";
    decoration: "delicate" | "detailed" | "sculpted";
    handle: "classic" | "ornate";
  };
  inStock: number;
};

const img = (name: string) => `/mugs/${name}.jpg`;

/**
 * Catalog is rebuilt from studio photos. Add mugs two sides at a time.
 * Prices set per piece from size, decoration, and handle complexity.
 */
export const mugs: Mug[] = [
  {
    id: "sakura-whisper",
    name: "Sakura Whisper",
    price: 30,
    category: "floral",
    tagline: "Blush branches on soft cream clay",
    description:
      "Delicate pink blossom sprays wind around a pale, wheel-thrown body. Thin brown stems and soft petal clusters keep the surface quiet and airy — a daily mug with spring in every pour.",
    size: "12 oz · standard cup",
    techniques: ["Wheel thrown", "Underglaze painting", "Clear glaze"],
    images: [img("sakura-a"), img("sakura-b")],
    complexity: {
      size: "standard",
      decoration: "delicate",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "monstera-grove",
    name: "Monstera Grove",
    price: 40,
    category: "botanical",
    tagline: "Fenestrated greens and fan leaves",
    description:
      "Broad monstera and ginkgo-like fans stack in layered greens with careful vein work. The handle carries a thumb rest and tail flourish — a houseplant mug for people who notice the leaves.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Underglaze wash", "Line work", "Clear glaze"],
    images: [img("monstera-a"), img("monstera-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "harbor-town",
    name: "Harbor Town",
    price: 40,
    category: "cityscape",
    tagline: "Painted rooftops under a blue sky",
    description:
      "A full narrative wrap: peaked roofs, lit windows, a climbing tree, and green hills against a brushed blue sky. Multi-color scene painting at this density is rare in the kiln — a small mural you can hold.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Scene painting",
      "Colored underglazes",
      "Clear glaze",
    ],
    images: [img("harbor-a"), img("harbor-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "cresting-tide",
    name: "Cresting Tide",
    price: 40,
    category: "landscape",
    tagline: "Layered blue waves and pale foam",
    description:
      "Indigo and sky-blue swells roll under soft cream crests. Dense line work fills the lower body while the rim stays calm and open. A spurred handle keeps the form balanced in the hand.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Layered underglaze", "Line work", "Clear glaze"],
    images: [img("wave-a"), img("wave-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "lily-pond",
    name: "Lily Pond",
    price: 45,
    category: "botanical",
    tagline: "Water lilies on a brushed blue wash",
    description:
      "Pale lotuses and lime pads float across a watery blue body. Outlined blooms and open leaves keep the surface airy. A scrolled, fully ornate handle finishes the piece.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Washes",
      "Outline drawing",
      "Clear glaze",
    ],
    images: [img("lily-pond-a"), img("lily-pond-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "garden-walk",
    name: "Garden Walk",
    price: 45,
    category: "floral",
    tagline: "Asters, peonies, and soft lilies",
    description:
      "A multi-color garden wraps the cup: blue aster faces, blush peony buds, peach lilies, and veined green leaves. More palette and drawing work than any other floral on the shelf — priced at the top of the range.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Multi-color underglaze",
      "Line work",
      "Clear glaze",
    ],
    images: [img("garden-a"), img("garden-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "sunrise-ridge",
    name: "Sunrise Ridge",
    price: 40,
    category: "landscape",
    tagline: "Sun over mountains, cabin on the green",
    description:
      "Radiating sunrise, blue ridgelines, and contour-drawn peaks wrap one face; the reverse holds a small cabin with chimney smoke on rolling green hills. Knotted handle detail and full narrative painting put this at the top of the landscape range.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Scene painting",
      "Contour line work",
      "Clear glaze",
    ],
    images: [img("sunrise-ridge-a"), img("sunrise-ridge-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "cloud-peak",
    name: "Cloud Peak",
    price: 45,
    category: "landscape",
    tagline: "Soft mountains under drifting clouds",
    description:
      "A pale blue wash sky with outlined clouds sits above contour-lined foothills and a central peak. Quieter than Sunrise Ridge, with a classic loop handle and a soft camping-orange accent tucked into the hills.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Wash sky", "Line drawing", "Clear glaze"],
    images: [img("cloud-peak-a"), img("cloud-peak-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "classic",
    },
    inStock: 1,
  },
  {
    id: "pastel-village",
    name: "Pastel Village",
    price: 40,
    category: "cityscape",
    tagline: "Soft townhouses and hillside homes",
    description:
      "A storybook skyline in peach, blue, pink, and gold climbs a gentle green hill. Clouds and trees fill the pale sky; an ornate thumb-rest handle frames the scene. Full multi-color town painting — a sibling spirit to Harbor Town.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Scene painting",
      "Colored underglazes",
      "Clear glaze",
    ],
    images: [img("pastel-village-a"), img("pastel-village-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "star-bloom",
    name: "Star Bloom",
    price: 45,
    category: "botanical",
    tagline: "Blue star flowers and tropical pattern",
    description:
      "A bold blue star bloom anchors one face; the reverse layers banana leaves, orange fronds, and scalloped ground pattern in dense underglaze line work. Ornate spurred handle — among the most patterned pieces on the shelf.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Multi-color underglaze",
      "Pattern drawing",
      "Clear glaze",
    ],
    images: [img("star-bloom-a"), img("star-bloom-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "tropic-bloom",
    name: "Tropic Bloom",
    price: 45,
    category: "botanical",
    tagline: "Bird of paradise, monstera, and wildflowers",
    description:
      "Orange bird-of-paradise spikes and broad banana leaves rise beside soft pink blooms on one side; the reverse mixes a cobalt flower, monstera, and peach blossoms. Full tropical wrap with an ornate handle.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Multi-color underglaze",
      "Line work",
      "Clear glaze",
    ],
    images: [img("tropic-bloom-a"), img("tropic-bloom-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "winter-fox",
    name: "Winter Fox",
    price: 45,
    category: "landscape",
    tagline: "A fox in the snow under mountain peaks",
    description:
      "An orange fox sits among pink winter blooms while snow drifts past blue peaks and a pale sun. The reverse opens to quiet hills and falling snow. Narrative scene painting with a sturdy spurred handle.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Scene painting",
      "Figure drawing",
      "Clear glaze",
    ],
    images: [img("winter-fox-a"), img("winter-fox-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "songbird-meadow",
    name: "Songbird Meadow",
    price: 40,
    category: "floral",
    tagline: "Blue and orange birds among wildflowers",
    description:
      "A full wrap of meadow birds and blooms: a blue bird perched on an orange flower, an orange bird on a blue daisy, and another blue bird walking among pink and yellow blossoms. Classic loop handle; three studio views so you can see the whole story.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Figure painting",
      "Multi-color underglaze",
      "Clear glaze",
    ],
    images: [img("songbirds-a"), img("songbirds-b"), img("songbirds-c")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "classic",
    },
    inStock: 1,
  },
  {
    id: "curled-fox",
    name: "Curled Fox",
    price: 40,
    category: "botanical",
    tagline: "Sleeping fox among climbing vines",
    description:
      "Two orange foxes curl together under trailing green vines. The reverse continues the quiet leaf trail alone. Ornate spurred handle and figure work put this with the story pieces.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Figure painting",
      "Line work",
      "Clear glaze",
    ],
    images: [img("fox-vines-a"), img("fox-vines-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "cloud-drift",
    name: "Cloud Drift",
    price: 40,
    category: "landscape",
    tagline: "Carved clouds over a blue wash sky",
    description:
      "Layered white clouds with spiral centers float across a brushed blue band. Dense contour line work fills the mid-body while the rim stays open and calm. Ornate handle with a small thumb rest.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Wash sky", "Contour drawing", "Clear glaze"],
    images: [img("cloud-drift-a"), img("cloud-drift-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "hillside-stream",
    name: "Hillside Stream",
    price: 40,
    category: "landscape",
    tagline: "Green hills, blue water, and open clouds",
    description:
      "Outlined clouds float above green contoured hills and a blue stream. The reverse opens into layered blue ridgelines with spiral cloud work. A looped thumb-rest handle keeps the form light in the hand.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Contour drawing", "Color wash", "Clear glaze"],
    images: [img("hillside-stream-a"), img("hillside-stream-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "sketch-city",
    name: "Sketch City",
    price: 35,
    category: "cityscape",
    tagline: "Color-blocked buildings in line ink",
    description:
      "A dense urban wrap of stacked houses and towers in purple, blue, green, red, and orange. Outline drawing with soft color fills; ornate scrolled handle. Full multi-building scene work at the top of the city range.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Scene painting",
      "Colored underglazes",
      "Clear glaze",
    ],
    images: [img("sketch-city-a"), img("sketch-city-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "folk-bird",
    name: "Folk Bird",
    price: 45,
    category: "floral",
    tagline: "Purple songbird and patterned blooms",
    description:
      "A lilac bird with peach wing patterning perches among leaves and tiny flowers. The reverse opens into large stylized blooms in peach, purple, and soft yellow. Ornate handle and dense multi-color folk painting.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Figure painting",
      "Multi-color underglaze",
      "Clear glaze",
    ],
    images: [img("folk-bird-a"), img("folk-bird-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "pink-trail",
    name: "Pink Trail",
    price: 35,
    category: "floral",
    tagline: "Round cup, trailing pink branches",
    description:
      "Soft pink leaflets climb brown stems under a fine band on a rounded, footed cup. Classic loop handle and open spacing — a smaller daily floral with quiet open spacing.",
    size: "11 oz · compact cup",
    techniques: ["Wheel thrown", "Underglaze painting", "Banded rim", "Clear glaze"],
    images: [img("pink-trail-a"), img("pink-trail-b")],
    complexity: {
      size: "standard",
      decoration: "delicate",
      handle: "classic",
    },
    inStock: 1,
  },
  {
    id: "striped-peak",
    name: "Striped Peak",
    price: 25,
    category: "landscape",
    tagline: "Textured mountain under blue wash",
    description:
      "A central peak filled with vertical stripe and scale texture sits over green foothills. Spiral clouds drift on a brushed blue sky. Ornate spurred handle on both faces of the wrap.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Texture drawing", "Wash sky", "Clear glaze"],
    images: [img("striped-peak-a"), img("striped-peak-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "fern-grove",
    name: "Fern Grove",
    price: 35,
    category: "botanical",
    tagline: "Ferns, monstera, and deep greens",
    description:
      "Light fern fronds and darker monstera leaves wrap a cream body. One face stays airy with pale greens; the reverse layers denser tropical foliage. Ornate spurred handle.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Underglaze wash", "Line work", "Clear glaze"],
    images: [img("fern-grove-a"), img("fern-grove-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "willow-blush",
    name: "Willow Blush",
    price: 35,
    category: "floral",
    tagline: "Tall cup with trailing pink stems",
    description:
      "Soft pink leaflets climb thin brown stems under a fine band on a taller, flared form. Classic loop handle and open spacing — a quiet daily floral.",
    size: "12 oz · standard cup",
    techniques: ["Wheel thrown", "Underglaze painting", "Banded rim", "Clear glaze"],
    images: [img("willow-blush-a"), img("willow-blush-b")],
    complexity: {
      size: "standard",
      decoration: "delicate",
      handle: "classic",
    },
    inStock: 1,
  },
  {
    id: "vine-fox",
    name: "Vine Foxes",
    price: 40,
    category: "botanical",
    tagline: "Fox among climbing vines and a tiny bird",
    description:
      "An orange fox curls among green vines; the reverse adds a tiny blue bird and more leaf spirals. Ornate spurred handle and figure work — a companion piece to Curled Fox.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Figure painting",
      "Line work",
      "Clear glaze",
    ],
    images: [img("vine-fox-a"), img("vine-fox-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "tropic-fronds",
    name: "Tropic Fronds",
    price: 35,
    category: "botanical",
    tagline: "Monstera, banana leaves, and seed pods",
    description:
      "Large light-green monstera and dark banana leaves sit with orange palm accents. The reverse shows broad veined fronds, pale fern, and trailing seed pods. Loop thumb-rest handle on both faces.",
    size: "13 oz · standard cup",
    techniques: ["Wheel thrown", "Underglaze wash", "Line work", "Clear glaze"],
    images: [img("tropic-fronds-a"), img("tropic-fronds-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "mountain-lodge",
    name: "Mountain Lodge",
    price: 45,
    category: "landscape",
    tagline: "Cabin, waterfall, fox and snowy peaks",
    description:
      "A full story wrap: red cabin on a green hill, waterfall and tall pine on one face; snow-capped peaks, spruce forest, and a small moose on the reverse. Multi-color scene painting with an ornate handle.",
    size: "14 oz · generous cup",
    techniques: [
      "Wheel thrown",
      "Scene painting",
      "Figure drawing",
      "Clear glaze",
    ],
    images: [img("mountain-lodge-a"), img("mountain-lodge-b")],
    complexity: {
      size: "generous",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
  {
    id: "moon-fox",
    name: "Moon Fox",
    price: 45,
    category: "botanical",
    tagline: "Single fox under a pale moon and vines",
    description:
      "An orange fox curls beneath a soft moon while green vines spiral around the body. The reverse is pure leaf scrollwork. Distinct from Curled Fox (two foxes) — ornate spurred handle and dense figure work.",
    size: "13 oz · standard cup",
    techniques: [
      "Wheel thrown",
      "Figure painting",
      "Line work",
      "Clear glaze",
    ],
    images: [img("moon-fox-a"), img("moon-fox-b")],
    complexity: {
      size: "standard",
      decoration: "detailed",
      handle: "ornate",
    },
    inStock: 1,
  },
];

export const categories: { id: MugCategory | "all"; label: string }[] = [
  { id: "all", label: "All pieces" },
  { id: "floral", label: "Floral" },
  { id: "botanical", label: "Botanical" },
  { id: "landscape", label: "Landscape" },
  { id: "cityscape", label: "Cityscape" },
];

export function getMug(id: string): Mug | undefined {
  return mugs.find((m) => m.id === id);
}

export function formatPrice(n: number): string {
  return `$${n}`;
}
