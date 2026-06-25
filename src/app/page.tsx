"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CartSummary } from "@/components/cart-summary";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { QuantityOption } from "@/lib/types";

const defaultSelections = Object.fromEntries(
  products.map((product) => [product.id, "500g" as QuantityOption]),
);

export default function HomePage() {
  const { addToCart } = useStore();
  const [category, setCategory] = useState<"all" | "fruit" | "vegetable">("all");
  const [selectedByProduct, setSelectedByProduct] =
    useState<Record<string, QuantityOption>>(defaultSelections);

  const filteredProducts = useMemo(() => {
    if (category === "all") return products;
    return products.filter((product) => product.category === category);
  }, [category]);

  return (
    <div className="min-h-screen bg-[var(--mc-shell)] text-[var(--mc-deep)]">
      <main className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <nav className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--mc-surface-border)] bg-white px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--mc-muted)]">Mumbai Fresh Delivery</p>
            <h1 className="font-display text-2xl font-semibold">Mangalorean Cuisine</h1>
          </div>
          <div className="flex gap-2">
            <Link href="/" className="rounded-full border border-[var(--mc-surface-border)] px-4 py-2 text-sm font-medium">
              Storefront
            </Link>
            <Link href="/admin" className="rounded-full bg-[var(--mc-primary)] px-4 py-2 text-sm font-medium text-white">
              Admin View
            </Link>
          </div>
        </nav>

        <section className="relative overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_top_left,_#fff4d6,_#dbf5e7_40%,_#eef7ff)] p-7 sm:p-10">
          <p className="mb-3 inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--mc-muted)]">
            Fruits and Vegetables
          </p>
          <h2 className="max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
            Book farm-fresh produce for Mumbai homes in just a few taps.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--mc-muted)] sm:text-base">
            Select from fixed packs of 500g, 1kg, 2kg, or 3kg. Choose a delivery window (morning or evening), and continue to payment integration in the next phase.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-semibold">Today&apos;s Menu</h3>
              <div className="flex gap-2">
                {[
                  { id: "all", label: "All" },
                  { id: "fruit", label: "Fruits" },
                  { id: "vegetable", label: "Vegetables" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id as "all" | "fruit" | "vegetable")}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      category === item.id
                        ? "bg-[var(--mc-primary)] text-white"
                        : "border border-[var(--mc-surface-border)] bg-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => {
                const selectedOption = selectedByProduct[product.id] ?? "500g";
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    selected={selectedOption}
                    onSelect={(value) =>
                      setSelectedByProduct((prev) => ({
                        ...prev,
                        [product.id]: value,
                      }))
                    }
                    onAdd={() => addToCart(product.id, selectedOption)}
                  />
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-5 lg:h-fit">
            <CartSummary />
          </div>
        </section>
      </main>
    </div>
  );
}