import type { WhiskyProduct } from "@/types/product";
import { brandConfig } from "@/data/brandConfig";

const idPrefix = brandConfig.mark.toLowerCase();

export const productsData: WhiskyProduct[] = [
  {
    id: `${idPrefix}-01`,
    slug: "oui-kifaru-gold",
    name: "Oui Kifaru Gold",
    category: "Blended Malt Whiskey",
    shortDescription:
      "A premium blended malt whiskey in a pocket flask—deep golden amber marked by the charging Kifaru rhino crest.",
    fullDescription:
      "Oui Kifaru Gold pairs a bold rhino emblem with a smooth premium blended malt. Bottled in a compact 90 ml glass flask with a black and gold label, it is built to travel and made to be shared.",
    primaryImage: "/images/product-oui-kifaru-gold-v2.webp",
    primaryImageAlt:
      "Oui Kifaru Gold 90 ml glass flask of amber whiskey with black and gold rhino crest label",
    heroImage: "/images/product-oui-kifaru-gold-v2.webp",
    bottleImage: "/images/product-oui-kifaru-gold-v2.webp",
    gallery: [
      {
        src: "/images/product-oui-kifaru-gold-v2.webp",
        alt: "Oui Kifaru Gold whiskey flask glowing amber against a dark background",
        caption: "90 ml glass flask with embossed base and branded black cap",
      },
    ],
    alcoholPercentage: "20° UP · 62.8% v/v",
    volume: "90 ml",
    availableSizes: ["90 ml Flask"],
    ageStatement: "Premium Blend",
    caskType: "Blended Malt",
    aroma: "Warm honeyed malt, vanilla, and light toasted oak.",
    flavour: "Rich golden malt, caramel, dried fruit, and gentle spice.",
    finish: "Smooth and warming with a lingering oak sweetness.",
    tastingNotes: ["Honeyed Malt", "Caramel", "Vanilla", "Toasted Oak", "Spice"],
    ingredients: "Blended malt whiskey",
    featured: true,
    signature: true,
    displayOrder: 1,
    availability: "Available",
    seoTitle: "Oui Kifaru Gold | Premium Blended Malt Whiskey",
    seoDescription:
      "Discover Oui Kifaru Gold—a premium blended malt whiskey in a 90 ml flask, crowned by the Kifaru rhino crest.",
    ogImage: "/images/product-oui-kifaru-gold-v2.webp",
  },
  {
    id: `${idPrefix}-02`,
    slug: "mambo-waragi-gin",
    name: "Mambo Waragi Gin",
    category: "Waragi Gin",
    shortDescription:
      "A crisp, clear waragi gin under the crowned lion—distilled from grain in Nairobi. Le pouvoir est en toi.",
    fullDescription:
      "Mambo Waragi Gin is a clean grain-distilled spirit, distilled and bottled by Mambo Spirits Ltd. in Nairobi, Kenya. Its red and gold crowned-lion label carries the house motto: Le pouvoir est en toi—the power is in you.",
    primaryImage: "/images/product-mambo-waragi-v2.webp",
    primaryImageAlt:
      "Mambo Waragi Gin 300 ml clear bottle with red cap and red and gold crowned lion label",
    heroImage: "/images/product-mambo-waragi-v2.webp",
    bottleImage: "/images/product-mambo-waragi-v2.webp",
    gallery: [
      {
        src: "/images/product-mambo-waragi-v2.webp",
        alt: "Mambo Waragi Gin clear bottle with crowned lion label against a dark background",
        caption: "300 ml clear bottle with red and gold crowned lion label",
      },
    ],
    alcoholPercentage: "42.8% v/v",
    volume: "300 ml",
    availableSizes: ["300 ml"],
    origin: "Nairobi, Kenya",
    ageStatement: "Premium Quality",
    caskType: "Distilled from Grain",
    aroma: "Clean grain spirit with bright citrus and fresh botanical lift.",
    flavour: "Crisp and clear with citrus peel and a light peppery edge.",
    finish: "Clean, dry, and warming.",
    tastingNotes: ["Citrus Peel", "Clean Grain", "Botanicals", "Pepper"],
    ingredients: "Distilled from grain",
    productionProcess:
      "Distilled and bottled by Mambo Spirits Ltd., Nairobi, Kenya.",
    featured: true,
    signature: false,
    displayOrder: 2,
    availability: "For Export Only",
    seoTitle: "Mambo Waragi Gin | Product of Kenya",
    seoDescription:
      "Explore Mambo Waragi Gin—a crisp grain-distilled waragi from Nairobi, Kenya. Le pouvoir est en toi.",
    ogImage: "/images/product-mambo-waragi-v2.webp",
  },
  {
    id: `${idPrefix}-03`,
    slug: "kitoko-tangawizi",
    name: "Kitoko Tangawizi",
    category: "Ginger Drink",
    shortDescription:
      "A bold, refreshing ginger drink with real root fire. Fungola moko, fungola esengo—open one, open joy.",
    fullDescription:
      "Kitoko Tangawizi brings together the warmth of fresh ginger root and a bright, sweet finish in a deep ruby bottle. Its name means beautiful ginger, and its promise is printed on every label: Fungola moko, fungola esengo.",
    primaryImage: "/images/product-kitoko-tangawizi-v2.webp",
    primaryImageAlt:
      "Kitoko Tangawizi deep red bottle with red cap and yellow ginger root label",
    heroImage: "/images/product-kitoko-tangawizi-v2.webp",
    bottleImage: "/images/product-kitoko-tangawizi-v2.webp",
    gallery: [
      {
        src: "/images/product-kitoko-tangawizi-v2.webp",
        alt: "Kitoko Tangawizi ginger drink bottle glowing red against a dark background",
        caption: "Ruby bottle with yellow ginger root label",
      },
    ],
    caskType: "Ginger Root",
    aroma: "Fresh-cut ginger root, citrus, and warm spice.",
    flavour: "Zesty ginger heat balanced by a bright, sweet body.",
    finish: "Lively and warming with a clean ginger tingle.",
    tastingNotes: ["Fresh Ginger", "Citrus", "Warm Spice", "Sweet Finish"],
    ingredients: "Ginger root",
    featured: true,
    signature: false,
    displayOrder: 3,
    availability: "Available",
    seoTitle: "Kitoko Tangawizi | Ginger Drink",
    seoDescription:
      "Meet Kitoko Tangawizi—a bold, refreshing ginger drink. Fungola moko, fungola esengo.",
    ogImage: "/images/product-kitoko-tangawizi-v2.webp",
  },
];
