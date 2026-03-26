import productBag from "@/assets/product-bag.jpg";
import productSneakers from "@/assets/product-sneakers.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productSunglasses from "@/assets/product-sunglasses.jpg";
import productSweater from "@/assets/product-sweater.jpg";
import productMug from "@/assets/product-mug.jpg";
import productWallet from "@/assets/product-wallet.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Artisan Leather Crossbody",
    price: 189,
    originalPrice: 249,
    description: "Hand-stitched Italian leather crossbody bag with brass hardware and adjustable strap.",
    category: "Bags",
    image: productBag,
    badge: "Sale",
  },
  {
    id: "2",
    name: "Minimal White Sneakers",
    price: 145,
    description: "Premium leather sneakers with cushioned insole and clean silhouette.",
    category: "Footwear",
    image: productSneakers,
  },
  {
    id: "3",
    name: "Heritage Gold Watch",
    price: 320,
    description: "Swiss-inspired timepiece with rose gold case and genuine leather strap.",
    category: "Accessories",
    image: productWatch,
    badge: "Bestseller",
  },
  {
    id: "4",
    name: "Tortoise Shell Sunglasses",
    price: 95,
    description: "Handcrafted acetate frames with UV400 polarized lenses.",
    category: "Accessories",
    image: productSunglasses,
  },
  {
    id: "5",
    name: "Wool Ribbed Sweater",
    price: 210,
    originalPrice: 280,
    description: "Luxurious merino wool sweater in a relaxed fit with ribbed texture.",
    category: "Clothing",
    image: productSweater,
    badge: "Sale",
  },
  {
    id: "6",
    name: "Ceramic Matte Mug",
    price: 38,
    description: "Handmade ceramic mug with matte black finish. 12oz capacity.",
    category: "Lifestyle",
    image: productMug,
  },
  {
    id: "7",
    name: "Cognac Bifold Wallet",
    price: 120,
    description: "Full-grain leather wallet with RFID protection and 8 card slots.",
    category: "Accessories",
    image: productWallet,
    badge: "New",
  },
];

export const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
