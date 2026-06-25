import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "p-apple",
    sku: "MC-FR-APL-01",
    name: "Shimla Apple",
    category: "fruit",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Freshly sorted",
    badge: "Top Seller",
    prices: { "500g": 95, "1kg": 180, "2kg": 350, "3kg": 510 },
    stockByOption: { "500g": 40, "1kg": 35, "2kg": 20, "3kg": 16 },
  },
  {
    id: "p-banana",
    sku: "MC-FR-BAN-02",
    name: "Elaichi Banana",
    category: "fruit",
    image:
      "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Farm direct",
    prices: { "500g": 42, "1kg": 78, "2kg": 150, "3kg": 210 },
    stockByOption: { "500g": 60, "1kg": 42, "2kg": 25, "3kg": 18 },
  },
  {
    id: "p-pomegranate",
    sku: "MC-FR-POM-03",
    name: "Pomegranate",
    category: "fruit",
    image:
      "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Premium grade",
    prices: { "500g": 88, "1kg": 170, "2kg": 325, "3kg": 470 },
    stockByOption: { "500g": 36, "1kg": 29, "2kg": 14, "3kg": 10 },
  },
  {
    id: "p-tomato",
    sku: "MC-VE-TOM-11",
    name: "Tomato",
    category: "vegetable",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Fresh harvest",
    badge: "Mumbai Favorite",
    prices: { "500g": 34, "1kg": 65, "2kg": 124, "3kg": 175 },
    stockByOption: { "500g": 80, "1kg": 65, "2kg": 42, "3kg": 28 },
  },
  {
    id: "p-onion",
    sku: "MC-VE-ONI-12",
    name: "Onion",
    category: "vegetable",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Everyday essential",
    prices: { "500g": 28, "1kg": 52, "2kg": 98, "3kg": 144 },
    stockByOption: { "500g": 95, "1kg": 72, "2kg": 55, "3kg": 36 },
  },
  {
    id: "p-potato",
    sku: "MC-VE-POT-13",
    name: "Potato",
    category: "vegetable",
    image:
      "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Clean and sorted",
    prices: { "500g": 26, "1kg": 48, "2kg": 89, "3kg": 128 },
    stockByOption: { "500g": 100, "1kg": 70, "2kg": 50, "3kg": 32 },
  },
  {
    id: "p-spinach",
    sku: "MC-VE-SPN-14",
    name: "Palak (Spinach)",
    category: "vegetable",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Leafy and fresh",
    prices: { "500g": 30, "1kg": 56, "2kg": 104, "3kg": 149 },
    stockByOption: { "500g": 55, "1kg": 36, "2kg": 22, "3kg": 12 },
  },
  {
    id: "p-carrot",
    sku: "MC-VE-CAR-15",
    name: "Carrot",
    category: "vegetable",
    image:
      "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=1200&q=80",
    unitLabel: "Crunchy and sweet",
    prices: { "500g": 32, "1kg": 59, "2kg": 112, "3kg": 162 },
    stockByOption: { "500g": 65, "1kg": 46, "2kg": 27, "3kg": 16 },
  },
];