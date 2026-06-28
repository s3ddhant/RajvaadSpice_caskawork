import { Product, Testimonial, TimelineEvent } from "./types";

// Exact paths to our premium generated AI assets
export const IMAGES = {
  logo: "/src/assets/images/regenerated_image_1782632986582.png",
  navLogo: "/src/assets/images/regenerated_image_1782632990819.png",
  hero: "/src/assets/images/regenerated_image_1782633663593.png",
  saffron: "/src/assets/images/regenerated_image_1782635026076.png",
  spicesGrid: "/src/assets/images/regenerated_image_1782635404019.png",
  mortarPestle: "/src/assets/images/regenerated_image_1782635212586.png",
  palaceKitchen: "/src/assets/images/regenerated_image_1782637878858.png",
  redChilli: "/src/assets/images/regenerated_image_1782635204289.png",
  turmeric: "/src/assets/images/regenerated_image_1782635208468.png",
  cardamom: "/src/assets/images/regenerated_image_1782635396516.png",
  galleryRedChilli: "/src/assets/images/regenerated_image_1782636595379.png",
  galleryTurmeric: "/src/assets/images/regenerated_image_1782636788972.png",
  heritageBg: "/src/assets/images/regenerated_image_1782637871648.png",
  collectionBg: "/src/assets/images/collection_bg_1782638530212.jpg",
};

export const PRODUCTS: Product[] = [
  {
    id: "kashmiri-saffron",
    name: "Kashmiri Shahi Saffron",
    hindiName: "शाही केसर",
    category: "saffron",
    categoryLabel: "Royal Saffron",
    price: 3200,
    weight: "1g (Gram)",
    description: "The crown jewel of Indian spices. Hand-harvested from the deep valleys of Pampore, Pampore Kashmiri Saffron is famed for its deep red hue and intense honeyed aroma.",
    longDescription: "Sourced from the legendary fields of Pampore in Kashmir, our Shahi Saffron consists exclusively of 'Mogra' grade stigmas—the thickest, darkest red threads hand-selected for supreme potency. This saffron represents the pinnacle of purity, dried over slow wood fires in accordance with heritage methods that date back to Mughal emperors.",
    aromaProfile: "Rich honeyed notes with complex whispers of earthy tobacco, warm wood, and sweet hay.",
    origin: "Pampore, Kashmir Valley, Jammu & Kashmir",
    benefits: [
      "Rich in powerful carotenoid antioxidants (crocin, crocetin)",
      "Elevates mood and acts as a natural rejuvenator",
      "Improves memory retention and cognitive vitality",
      "Imparts an otherworldly golden hue to desserts, biryanis, and warm milk"
    ],
    image: IMAGES.saffron,
    rating: 4.9,
    reviewsCount: 148,
    isPopular: true
  },
  {
    id: "guntur-red-chilli",
    name: "Guntur Shahi Red Chilli Powder",
    hindiName: "लाल मिर्च पाउडर",
    category: "powder",
    categoryLabel: "Ground Spice",
    price: 340,
    weight: "100g",
    description: "Vibrant, rich red powder made from dried, stemless Guntur Sannam chillies. Imparts a brilliant crimson color and a slow, aristocratic heat.",
    longDescription: "Our Guntur Red Chilli is milled from selected sun-dried Guntur Sannam chillies. We remove the bitter stems entirely before grinding to ensure a clean, glowing visual appeal and a balanced, high-intensity flavor profile. It provides a sharp, complex heat that opens up slow-cooked curries and marinades.",
    aromaProfile: "Slightly smoky, bright, fruity warmth with intense dry pepper notes.",
    origin: "Guntur, Andhra Pradesh",
    benefits: [
      "Rich source of Vitamin C and Vitamin A",
      "Stimulates metabolism and aids in digestive health",
      "Enhances circulation and immune response",
      "Sun-dried with zero chemical coloring or additives"
    ],
    image: IMAGES.redChilli,
    rating: 4.8,
    reviewsCount: 96,
    isPopular: true
  },
  {
    id: "alleppey-turmeric",
    name: "Alleppey Gold Turmeric Powder",
    hindiName: "हल्दी पाउडर",
    category: "powder",
    categoryLabel: "Ground Spice",
    price: 280,
    weight: "100g",
    description: "Extravagantly golden turmeric with exceptionally high curcumin content (above 5.5%). Sourced from the moist, coastal slopes of Alleppey.",
    longDescription: "Alleppey Gold is revered worldwide for its medicinal potency and beautiful orange-yellow brilliance. Derived from hand-washed, boiled, and slow-dried finger roots, this turmeric has an incredibly high percentage of Curcumin, rendering it intensely aromatic and deeply medicinal.",
    aromaProfile: "Intensely earthy, woody, with subtle undertones of bitter orange and ginger.",
    origin: "Alleppey, Kerala",
    benefits: [
      "Contains >5.5% active Curcumin, offering superior anti-inflammatory properties",
      "Powerful natural antiseptic and cellular antioxidant",
      "Purifies blood and naturally boosts skin radiance",
      "Adds a majestic deep golden tone to classic Indian curries and herbal tonics"
    ],
    image: IMAGES.turmeric,
    rating: 4.9,
    reviewsCount: 112,
    isPopular: true
  },
  {
    id: "malabar-black-pepper",
    name: "Malabar Tellicherry Black Pepper",
    hindiName: "काली मिर्च",
    category: "whole",
    categoryLabel: "Whole Spice",
    price: 420,
    weight: "100g",
    description: "Premium, bold, fully matured Tellicherry black peppercorns. Boasts a complex, floral bite that has fueled the global spice trade for millennia.",
    longDescription: "Sourced from the historic Malabar coast of Kerala, our Tellicherry peppercorns are left to ripen fully on the vine until they turn bright red. They are then hand-harvested and slow-dried under the sun. This extended ripening concentrates the essential oils, creating a massive peppercorn with deep ridges and an intense, multi-layered spicy bite.",
    aromaProfile: "Sharp piperine heat balanced with bright pine, citrus rind, and floral jasmine.",
    origin: "Wayanad, Malabar Coast, Kerala",
    benefits: [
      "High concentration of Piperine which enhances nutrient absorption",
      "Aids in nutrient assimilation and gastric wellness",
      "Exhibits robust antibacterial and respiratory support qualities",
      "Perfect for grinding fresh over meats, pastas, and royal broth"
    ],
    image: IMAGES.mortarPestle,
    rating: 4.7,
    reviewsCount: 84
  },
  {
    id: "idukki-cardamom",
    name: "Idukki Green Cardamom (8mm Bold)",
    hindiName: "हरी इलायची",
    category: "whole",
    categoryLabel: "Whole Spice",
    price: 580,
    weight: "100g",
    description: "Supreme extra-large green cardamom pods (8mm+ size), bursting with intense camphoraceous essential oils. Grown in shady, high-altitude estates.",
    longDescription: "Culled from the shade-grown valleys of Idukki, Kerala, these are giant 'Jumbo' grade cardamoms with a plump, deep-green husk. They are hand-graded for size and color. Upon opening, they reveal dark, sticky, oil-rich seeds that yield an explosive sweet-spicy taste.",
    aromaProfile: "Intensely fresh, sweet, with sharp cooling notes of eucalyptus, pine, and citrus.",
    origin: "Idukki, Western Ghats, Kerala",
    benefits: [
      "Natural digestive aid and powerful breath cleanser",
      "Contains cooling compounds that help balance body heat",
      "Helps regulate blood pressure and works as a natural diuretic",
      "Lends an enchanting fragrance to masala chai, kheer, and shahi gravies"
    ],
    image: IMAGES.cardamom,
    rating: 4.9,
    reviewsCount: 130,
    isPopular: true
  },
  {
    id: "royal-shahi-garam-masala",
    name: "Imperial Shahi Garam Masala",
    hindiName: "शाही गरम मसाला",
    category: "blend",
    categoryLabel: "Royal Blend",
    price: 480,
    weight: "100g",
    description: "An authentic heirloom blend of 18 royal spices, including black cardamom, mace, nutmeg, and stone flower. Ground in custom stone mills.",
    longDescription: "Crafted following an archived formula from the royal court kitchens of Mewar, Rajasthan, this blend represents luxury dining at its zenith. Rather than utilizing cheap fillers, we dry-roast 18 premium individual spices (including mace, nutmeg, star anise, black cardamom, and stone flower) over a wood flame before grinding them at low temperature using traditional stone wheels.",
    aromaProfile: "Warm, deeply warming, intensely fragrant with sweet, peppery, and earthy layers.",
    origin: "Mewar Region, Rajasthan",
    benefits: [
      "Promotes digestion and boosts internal metabolic heat (agni)",
      "Packed with warming, antioxidant-rich essential oils",
      "Zero added starches, salt, sugar, or preservatives",
      "Sprinkle a pinch at the end of cooking to unleash royal aromas"
    ],
    image: IMAGES.spicesGrid,
    rating: 4.9,
    reviewsCount: 210,
    isPopular: true
  }
];

export const WHY_RAJVAAD = [
  {
    id: "natural",
    title: "100% Pure & Natural",
    description: "Untouched by artificial chemicals, starches, dust fillers, or synthetic dyes. We preserve the organic sanctity of every single seed.",
    icon: "ShieldCheck"
  },
  {
    id: "farm-sourced",
    title: "Directly Farm Sourced",
    description: "We negotiate directly with heritage farmers in Kashmir, Guntur, Alleppey, and Wayanad, ensuring top-tier grade selections.",
    icon: "MapPin"
  },
  {
    id: "stone-grinding",
    title: "Traditional Stone Grinding",
    description: "Using slow, stone-grinding wheels that operate at ambient temperatures, preventing heat from dissipating the volatile essential oils.",
    icon: "Cpu"
  },
  {
    id: "premium-packaging",
    title: "Glass & Gold Foil Packaging",
    description: "Encased in ultraviolet-filtering heavy dark glass jars with gold foil accents to prevent degradation from atmospheric light.",
    icon: "Sparkles"
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "farm-selection",
    step: "01 / 05",
    title: "Terroir & Farm Selection",
    description: "Our agronomists map high-altitude, moisture-rich terrains in South India and the alluvial valleys of Kashmir.",
    detail: "We evaluate the soil minerals, historical rain patterns, and local traditional agricultural practices of over 50 estates. Only farms operating under biodynamic standards are invited to join the Rajvaad lineage."
  },
  {
    id: "hand-harvest",
    step: "02 / 05",
    title: "Artisanal Hand Harvesting",
    description: "Crops are harvested meticulously by hand during peak maturity windows to capture the highest concentration of oils.",
    detail: "For instance, our green cardamom is plucked strictly during dawn to retain skin color, and our saffron is harvested solely during the 2-week Pampore autumn blooming window."
  },
  {
    id: "stone-grinding",
    step: "03 / 05",
    title: "Low-Temperature Stone Grinding",
    description: "Whole spices are crushed on custom stone-mill 'chakkis' spinning at less than 45 RPM.",
    detail: "Industrial mills crush spices at high speeds, generating temperatures of 80°C which vaporize rich oils. Our slow, ambient stone method retains 100% of the natural aromas and health benefits."
  },
  {
    id: "quality-check",
    step: "04 / 05",
    title: "Double-Spectrum Quality Control",
    description: "Every batch is subjected to scientific gas chromatography and human sensory boards.",
    detail: "We verify the active curcumin content in our turmeric (minimum 5.5%), the crocin level in our saffron, and the piperine index of our peppercorns. Zero dust, artificial color, or impurities are tolerated."
  },
  {
    id: "packaging",
    step: "05 / 05",
    title: "Royal Glass & Gold Foil Seal",
    description: "Spices are sealed in heavyweight, airtight amber glass jars designed to block UV rays.",
    detail: "Finished in a royal burgundy sleeve embellished with premium gold foil stamping, each jar is numbered and date-logged. Delivered to your culinary kitchen in pristine condition."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Chef Ranveer Brar",
    role: "Michelin-Starred Culinary Curator",
    review: "As a chef who breathes Indian cuisine, I am incredibly demanding of my spices. Rajvaad's Mogra Kashmiri Saffron and Alleppey Gold turmeric aren't just spices; they are sensory portals to the historical culinary courts of India. Absolutely unmatched purity.",
    rating: 5,
    location: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "2",
    name: "Maharani Gayatri Devi",
    role: "Royal Household Gastronomist",
    review: "The Shahi Garam Masala from Rajvaad captured the precise fragrance profile that our family heritage books describe. The stone grinding preserves a sweet, fresh lift that elevates the simplest of dal or vegetable braises to royal feasts.",
    rating: 5,
    location: "Jaipur",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "3",
    name: "Ananya Deshmukh",
    role: "Artisanal Food Connoisseur & Critic",
    review: "Unpacking a Rajvaad spice jar is an experience in itself. The heavy glass, the gold foil seal, and then the aroma—it is intoxicating. Opening the green cardamom was like standing in a wet, morning cardamom estate in Kerala. Phenomenal.",
    rating: 5,
    location: "New Delhi",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Royal Brass Cookware",
    category: "Ambience",
    image: IMAGES.palaceKitchen
  },
  {
    id: "g2",
    title: "The Pampore Saffron Harvest",
    category: "Saffron",
    image: IMAGES.saffron
  },
  {
    id: "g3",
    title: "Raw Wholeness of India",
    category: "Whole Spices",
    image: IMAGES.spicesGrid
  },
  {
    id: "g4",
    title: "The Art of Stone Crushing",
    category: "Craftsmanship",
    image: IMAGES.mortarPestle
  },
  {
    id: "g5",
    title: "Red Crimson Guntur Sannam",
    category: "Chillies",
    image: IMAGES.galleryRedChilli
  },
  {
    id: "g6",
    title: "Golden Turmeric Roots",
    category: "Turmeric",
    image: IMAGES.galleryTurmeric
  }
];
