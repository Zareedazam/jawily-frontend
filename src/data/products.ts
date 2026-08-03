export type Product = {
  slug: string;
  name: string;
  category: "Wallet" | "Card Holder" | "Keychain";
  tagline: string;
  description: string;
  material: string;
  dimensions: string;
  capacity: string;
  finish: string;
  image: string;
  gallery: string[];
  comingSoon: true;
};

export const products: Product[] = [
  {
    slug: "heritage-bifold",
    name: "Heritage Bifold",
    category: "Wallet",
    tagline: "A classic silhouette, built to deepen with age.",
    description:
      "Our signature bifold is cut from full-grain bull hide and hand-stitched for lasting structure. Designed for everyday carry with a refined, compact profile that develops a rich patina over years of use.",
    material: "Full-grain bull hide leather",
    dimensions: "110 × 90 × 20 mm (closed)",
    capacity: "8 card slots · 2 note compartments · 1 ID window",
    finish: "Natural vegetable-tanned finish",
    image: "/images/wallet-1.jpg",
    gallery: ["/images/wallet-1.jpg", "/images/gallery-1.jpg", "/images/craft-detail.jpg"],
    comingSoon: true,
  },
  {
    slug: "compact-fold",
    name: "Compact Fold",
    category: "Wallet",
    tagline: "Minimal bulk. Maximum durability.",
    description:
      "A streamlined fold for those who travel light. Precision-cut panels and reinforced edges keep the form crisp while the leather softens into a personal companion.",
    material: "Full-grain bull hide leather",
    dimensions: "100 × 80 × 15 mm (closed)",
    capacity: "6 card slots · 1 note compartment",
    finish: "Aniline-dyed, hand-burnished edges",
    image: "/images/wallet-2.jpg",
    gallery: ["/images/wallet-2.jpg", "/images/gallery-2.jpg", "/images/craft-detail.jpg"],
    comingSoon: true,
  },
  {
    slug: "slim-card-sleeve",
    name: "Slim Card Sleeve",
    category: "Card Holder",
    tagline: "Essential cards. Nothing more.",
    description:
      "A slender sleeve engineered for front-pocket carry. Clean lines, tight tolerances, and a single piece of carefully selected hide.",
    material: "Full-grain bull hide leather",
    dimensions: "100 × 70 × 8 mm",
    capacity: "4–6 cards",
    finish: "Natural pull-up leather",
    image: "/images/cardholder-1.jpg",
    gallery: ["/images/cardholder-1.jpg", "/images/gallery-3.jpg", "/images/craft-detail.jpg"],
    comingSoon: true,
  },
  {
    slug: "folio-card-case",
    name: "Folio Card Case",
    category: "Card Holder",
    tagline: "Structured storage with quiet presence.",
    description:
      "A bi-panel card case with a centre pocket for folded notes or receipts. Balanced weight, precise stitching, and a silhouette that feels considered in the hand.",
    material: "Full-grain bull hide leather",
    dimensions: "105 × 75 × 12 mm",
    capacity: "8 card slots · 1 centre pocket",
    finish: "Semi-aniline finish",
    image: "/images/cardholder-2.jpg",
    gallery: ["/images/cardholder-2.jpg", "/images/gallery-1.jpg", "/images/story-leather.jpg"],
    comingSoon: true,
  },
  {
    slug: "key-loop",
    name: "Key Loop",
    category: "Keychain",
    tagline: "Small leather goods, made with the same care.",
    description:
      "A solid brass ring paired with a hand-cut leather strap. The same hide, the same edge work, the same standards — scaled for the keys you carry every day.",
    material: "Full-grain bull hide leather · solid brass hardware",
    dimensions: "Strap 110 × 18 mm",
    capacity: "Key ring with secure loop attachment",
    finish: "Hand-burnished edges · antique brass",
    image: "/images/keychain.jpg",
    gallery: ["/images/keychain.jpg", "/images/gallery-2.jpg", "/images/craft-detail.jpg"],
    comingSoon: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
