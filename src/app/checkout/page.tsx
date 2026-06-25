"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { products } from "@/lib/data";
import { estimateShippingInr, isMumbaiPincode } from "@/lib/shipping";
import { useStore } from "@/lib/store";
import type { CheckoutForm } from "@/lib/types";

const initialForm: CheckoutForm = {
  fullName: "",
  phone: "",
  line1: "",
  area: "",
  pincode: "",
  slot: "morning",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, totalPacks, clearCart } = useStore();
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [error, setError] = useState("");

  const shipping = useMemo(
    () => estimateShippingInr(totalPacks, form.slot),
    [form.slot, totalPacks],
  );

  const total = subtotal + shipping;

  function submitOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Please add products before checkout.");
      return;
    }

    if (!isMumbaiPincode(form.pincode)) {
      setError("Delivery is available only in Mumbai pincodes (400xxx).");
      return;
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");

    const orderId = `MC-${Date.now().toString().slice(-7)}`;
    sessionStorage.setItem(
      "mangalorean-last-order",
      JSON.stringify({ orderId, ...form, subtotal, shipping, total }),
    );
    clearCart();
    router.push(`/order-success?orderId=${orderId}`);
  }

  return (
    <div className="min-h-screen bg-[var(--mc-shell)]">
      <main className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <section className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--mc-muted)]">Checkout</p>
              <h1 className="font-display text-3xl">Delivery Details</h1>
            </div>
            <Link href="/" className="text-sm font-semibold text-[var(--mc-primary)]">
              Back to Store
            </Link>
          </div>

          <form className="space-y-4" onSubmit={submitOrder}>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Full Name</span>
              <input
                value={form.fullName}
                onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                required
                className="w-full rounded-xl border border-[var(--mc-surface-border)] px-3 py-2"
                placeholder="Your name"
              />
            </label>

            <label className="block text-sm">
              <span className="mb-1 block font-medium">Mobile Number</span>
              <input
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                required
                className="w-full rounded-xl border border-[var(--mc-surface-border)] px-3 py-2"
                placeholder="10-digit number"
              />
            </label>

            <label className="block text-sm">
              <span className="mb-1 block font-medium">Address Line</span>
              <input
                value={form.line1}
                onChange={(e) => setForm((prev) => ({ ...prev, line1: e.target.value }))}
                required
                className="w-full rounded-xl border border-[var(--mc-surface-border)] px-3 py-2"
                placeholder="Flat / Building / Street"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Area</span>
                <input
                  value={form.area}
                  onChange={(e) => setForm((prev) => ({ ...prev, area: e.target.value }))}
                  required
                  className="w-full rounded-xl border border-[var(--mc-surface-border)] px-3 py-2"
                  placeholder="Andheri / Dadar / Bandra"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Pincode (Mumbai only)</span>
                <input
                  value={form.pincode}
                  onChange={(e) => setForm((prev) => ({ ...prev, pincode: e.target.value }))}
                  required
                  className="w-full rounded-xl border border-[var(--mc-surface-border)] px-3 py-2"
                  placeholder="400001"
                />
              </label>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">Delivery Slot</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, slot: "morning" }))}
                  className={`rounded-xl border px-4 py-3 text-left ${
                    form.slot === "morning"
                      ? "border-[var(--mc-primary)] bg-[#effaf4]"
                      : "border-[var(--mc-surface-border)]"
                  }`}
                >
                  <p className="font-medium">Morning Dispatch</p>
                  <p className="text-xs text-[var(--mc-muted)]">8:00 AM - 12:00 PM</p>
                </button>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, slot: "evening" }))}
                  className={`rounded-xl border px-4 py-3 text-left ${
                    form.slot === "evening"
                      ? "border-[var(--mc-primary)] bg-[#effaf4]"
                      : "border-[var(--mc-surface-border)]"
                  }`}
                >
                  <p className="font-medium">Evening Dispatch</p>
                  <p className="text-xs text-[var(--mc-muted)]">4:00 PM - 8:00 PM</p>
                </button>
              </div>
            </div>

            {error ? <p className="rounded-xl bg-[#fff0ed] px-3 py-2 text-sm text-[#b63e1c]">{error}</p> : null}

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--mc-orange)] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Place Booking (Payment in Next Phase)
            </button>
          </form>
        </section>

        <aside className="h-fit rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5 lg:sticky lg:top-6">
          <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
          <div className="space-y-2 text-sm">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {product.name} ({item.quantityOption}) x {item.packs}
                  </span>
                  <span>₹{product.prices[item.quantityOption] * item.packs}</span>
                </div>
              );
            })}
          </div>

          <div className="my-4 h-px bg-[var(--mc-surface-border)]" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[var(--mc-muted)]">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-[var(--mc-muted)]">
              <span>Estimated Shipping ({form.slot})</span>
              <span>₹{shipping}</span>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <p className="mt-4 rounded-xl bg-[var(--mc-cream)] p-3 text-xs text-[var(--mc-muted)]">
            Shipping is currently restricted to Mumbai PIN codes (400xxx). Final courier assignment will be handled by third-party logistics integration in a later phase.
          </p>
        </aside>
      </main>
    </div>
  );
}