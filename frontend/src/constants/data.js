import img from "../assets/white_front.png";
import choco from "../assets/choco_front.png";

export const PRODUCTS = [
	{
		id: 1,
		tag: "Bestseller",
		name: "Thandai Flavour",
		desc: "A rich, aromatic fusion of traditional thandai spices — rose, cardamom, and saffron — packed into a clean protein punch that fuels your hustle.",
		protein: "20g Protein",
		calories: 180,
		carbs: "18g",
		fat: "5g",
		servings: 1,
		price: 50,
		oldPrice: 65,
		rating: 4.8,
		reviews: 124,
		image: img,
		flavors: ["Classic Thandai", "Rose Cardamom"],
		features: [
			"100% Vegetarian & Clean Ingredients",
			"NABL & FSSAI Certified",
			"Zero Bloat, Maximum Focus",
			"Ready in Less Than a Minute",
		],
		nutrition: [
			["Calories", "180 kcal"],
			["Protein", "20g"],
			["Carbohydrates", "18g"],
			["Fat", "5g"],
			["Fiber", "3g"],
			["Sodium", "95mg"],
		],
		reviewList: [
			{ name: "Arjun S.", stars: 5, text: "Tastes exactly like real thandai! Great protein hit for ₹50." },
			{ name: "Priya M.", stars: 5, text: "Finally a desi protein that doesn't taste artificial. Love it!" },
		],
	},
	{
		id: 2,
		tag: "Popular",
		name: "Chocolate Flavour",
		desc: "Deep, rich chocolate flavour with zero guilt. A smooth, indulgent protein fix that keeps you full, focused, and ready to grind.",
		protein: "20g Protein",
		calories: 185,
		carbs: "19g",
		fat: "5g",
		servings: 1,
		price: 50,
		oldPrice: 65,
		rating: 4.9,
		reviews: 218,
		image: choco,
		flavors: ["Dark Chocolate", "Chocolate Peanut"],
		features: [
			"100% Vegetarian & Clean Ingredients",
			"NABL & FSSAI Certified",
			"Zero Bloat, Maximum Focus",
			"Ready in Less Than a Minute",
		],
		nutrition: [
			["Calories", "185 kcal"],
			["Protein", "20g"],
			["Carbohydrates", "19g"],
			["Fat", "5g"],
			["Fiber", "2.5g"],
			["Sodium", "100mg"],
		],
		reviewList: [
			{ name: "Rohit K.", stars: 5, text: "Best chocolate protein at this price point. No compromise on taste." },
			{ name: "Sneha T.", stars: 5, text: "My go-to everyday protein. Mixes smooth and tastes amazing!" },
		],
	},
];

export const FEATURES = [
	{
		icon: "🌱",
		title: "Natural Ingredients",
		points: [
			"100% plant-based formulation",
			"No harmful chemicals used",
			"Safe for daily usage",
		],
	},

	{
		icon: "⚡",
		title: "Fast Results",
		points: [
			"Visible improvement quickly",
			"Scientifically tested process",
			"Designed for long-term impact",
		],
	},

	{
		icon: "🛡️",
		title: "Premium Quality",
		points: [
			"High-quality raw materials",
			"Strict quality control",
			"Trusted manufacturing standards",
		],
	},

	{
		icon: "🚚",
		title: "Quick Delivery",
		points: [
			"Fast nationwide shipping",
			"Secure product packaging",
			"Reliable customer support",
		],
	},
];

export const COMPETITIVE_EDGES = [
	{
		num: "1",
		title: "From Muscle to Mission",
		desc: "We believe that what you eat should be the foundation that supports your mental focus and professional drive.",
	},
	{
		num: "2",
		title: "Performance Without Penalty",
		desc: "High-density energy that leaves you feeling light and ready to work, not sluggish and tired.",
	},
	{
		num: "3",
		title: "Radical Transparency",
		desc: "Every batch is backed by verifiable data: NABL lab validation and FSSAI (Category 06) certification.",
	},
	{
		num: "4",
		title: "Built for the Grind",
		desc: "Whether library, field, or office—PROLINO bridges traditional integrity with modern scientific precision.",
	},
];

export const HOW_IT_WORKS = [
	{
		step: "1",
		title: "The Assembly",
		desc: "Empty the Oats & Seeds, Peanut Butter pouch, and Prolino Core pouch into a bowl or mug.",
	},
	{
		step: "2",
		title: "The Activation",
		desc: "Add boiling water or hot milk (150-200ml). Stir gently until everything is combined.",
	},
	{
		step: "3",
		title: "The Power Pause",
		desc: "Cover and wait 2-4 minutes. This activates the fibers and seeds. Stir and fuel your hustle.",
	},
];

export const PROMISE_STATS = [
	["100%", "Vegetarian"],
	["0g", "Artificial Fillers"],
	["20g", "Protein/Serving"],
];

export const FOOTER_LINKS = [
	["Products", "products"],
	["Our Story", "vision"],
	["Get Notified", "email"],
];