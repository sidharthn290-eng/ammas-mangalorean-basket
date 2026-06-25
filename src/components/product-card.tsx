"use client";

import Image from "next/image";
import { QUANTITY_OPTIONS, type Product, type QuantityOption } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  selected: QuantityOption;
  onSelect: (value: QuantityOption) => void;
  onAdd: () => void;
}

export function ProductCard({ product, selected, onSelect, onAdd }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--mc-surface-border)] bg-white shadow-[0_10px_30px_-24px_rgba(15,64,27,0.6)]">
      <div className="relative h-44 w-full">
        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--mc-accent)] px-3 py-1 text-xs font-semibold text-[var(--mc-deep)]">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--mc-muted)]">{product.sku}</p>
          <h3 className="text-lg font-semibold text-[var(--mc-deep)]">{product.name}</h3>
          <p className="text-sm text-[var(--mc-muted)]">{product.unitLabel}</p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {QUANTITY_OPTIONS.map((option) => {
            const active = selected === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onSelect(option)}
                className={`rounded-xl border px-2 py-2 text-sm font-medium transition ${
                  active
                    ? "border-[var(--mc-primary)] bg-[var(--mc-primary)] text-white"
                    : "border-[var(--mc-surface-border)] text-[var(--mc-deep)] hover:border-[var(--mc-primary)]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-[var(--mc-deep)]">₹{product.prices[selected]}</p>
          <button
            type="button"
            onClick={onAdd}
            className="rounded-xl bg-[var(--mc-orange)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}