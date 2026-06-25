"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "@/lib/data";
import type { CartItem, QuantityOption } from "@/lib/types";

interface StoreContextValue {
  cart: CartItem[];
  addToCart: (productId: string, quantityOption: QuantityOption) => void;
  removeFromCart: (itemId: string) => void;
  updatePacks: (itemId: string, packs: number) => void;
  clearCart: () => void;
  subtotal: number;
  totalPacks: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "mangalorean-cuisine-cart-v1";

function createItemId(productId: string, quantityOption: QuantityOption): string {
  return `${productId}-${quantityOption}`;
}

function loadInitialCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = localStorage.getItem(CART_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => loadInitialCart());

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        return acc;
      }
      return acc + product.prices[item.quantityOption] * item.packs;
    }, 0);
  }, [cart]);

  const totalPacks = useMemo(
    () => cart.reduce((acc, item) => acc + item.packs, 0),
    [cart],
  );

  const value: StoreContextValue = {
    cart,
    addToCart: (productId, quantityOption) => {
      const itemId = createItemId(productId, quantityOption);
      setCart((prev) => {
        const existing = prev.find((item) => item.id === itemId);
        if (existing) {
          return prev.map((item) =>
            item.id === itemId ? { ...item, packs: item.packs + 1 } : item,
          );
        }
        return [...prev, { id: itemId, productId, quantityOption, packs: 1 }];
      });
    },
    removeFromCart: (itemId) => {
      setCart((prev) => prev.filter((item) => item.id !== itemId));
    },
    updatePacks: (itemId, packs) => {
      setCart((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, packs: Math.max(1, packs) } : item,
        ),
      );
    },
    clearCart: () => {
      setCart([]);
    },
    subtotal,
    totalPacks,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}