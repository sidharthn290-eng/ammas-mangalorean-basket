export type Category = "fruit" | "vegetable";

export type QuantityOption = "500g" | "1kg" | "2kg" | "3kg";

export const QUANTITY_OPTIONS: QuantityOption[] = ["500g", "1kg", "2kg", "3kg"];

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Category;
  image: string;
  unitLabel: string;
  prices: Record<QuantityOption, number>;
  stockByOption: Record<QuantityOption, number>;
  badge?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  quantityOption: QuantityOption;
  packs: number;
}

export interface CheckoutForm {
  fullName: string;
  phone: string;
  line1: string;
  area: string;
  pincode: string;
  slot: "morning" | "evening";
}