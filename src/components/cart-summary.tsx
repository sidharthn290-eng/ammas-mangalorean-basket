"use client";

import Link from "next/link";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";

export function CartSummary() {
  const { cart, subtotal, totalPacks, removeFromCart, updatePacks } = useStore();

  return (
    <aside className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(15,64,27,0.7)]">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--mc-muted)]">Your Basket</p>
          <h2 className="text-xl font-semibold text-[var(--mc-deep)]">Fresh Picks</h2>
        </div>
        <p className="text-sm text-[var(--mc-muted)]">{totalPacks} packs</p>
      </div>

      <div className="space-y-3">
        {cart.length === 0 ? (
          <p className="rounded-xl bg-[var(--mc-cream)] p-4 text-sm text-[var(--mc-muted)]">
            Cart is empty. Add fruits or vegetables to continue.
          </p>
        ) : (
          cart.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;

            return (
              <div key={item.id} className="rounded-xl border border-[var(--mc-surface-border)] p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-[var(--mc-deep)]">{product.name}</p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs font-semibold text-[var(--mc-orange)]"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-[var(--mc-muted)]">{item.quantityOption}</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updatePacks(item.id, item.packs - 1)}
                      className="h-7 w-7 rounded-md border border-[var(--mc-surface-border)]"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">{item.packs}</span>
                    <button
                      type="button"
                      onClick={() => updatePacks(item.id, item.packs + 1)}
                      className="h-7 w-7 rounded-md border border-[var(--mc-surface-border)]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-5 space-y-2 rounded-xl bg-[var(--mc-cream)] p-4">
        <div className="flex justify-between text-sm text-[var(--mc-muted)]">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <p className="text-xs text-[var(--mc-muted)]">Shipping will be estimated at checkout for Mumbai delivery.</p>
      </div>

      <Link
        href="/checkout"
        className={`mt-4 block rounded-xl px-4 py-3 text-center text-sm font-semibold text-white transition ${
          cart.length === 0
            ? "pointer-events-none bg-slate-300"
            : "bg-[var(--mc-primary)] hover:brightness-110"
        }`}
      >
        Continue to Checkout
      </Link>
    </aside>
  );
}