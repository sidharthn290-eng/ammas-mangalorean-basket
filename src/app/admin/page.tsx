import Link from "next/link";
import { products } from "@/lib/data";

export default function AdminPage() {
  const activeProducts = products.length;
  const totalSku = products.length;

  return (
    <div className="min-h-screen bg-[var(--mc-shell)]">
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--mc-muted)]">Admin Dashboard</p>
            <h1 className="font-display text-3xl text-[var(--mc-deep)]">Mangalorean Cuisine Ops</h1>
          </div>
          <Link href="/" className="rounded-full bg-[var(--mc-primary)] px-4 py-2 text-sm font-semibold text-white">
            Back to Storefront
          </Link>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5">
            <p className="text-sm text-[var(--mc-muted)]">Active Products</p>
            <p className="mt-2 text-3xl font-semibold">{activeProducts}</p>
          </div>
          <div className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5">
            <p className="text-sm text-[var(--mc-muted)]">Live SKUs</p>
            <p className="mt-2 text-3xl font-semibold">{totalSku}</p>
          </div>
          <div className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5">
            <p className="text-sm text-[var(--mc-muted)]">Dispatch Windows</p>
            <p className="mt-2 text-3xl font-semibold">2 / day</p>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5">
            <h2 className="text-xl font-semibold">SKU Onboarding</h2>
            <p className="mt-1 text-sm text-[var(--mc-muted)]">Frontend-ready form. Backend integration comes next phase.</p>
            <form className="mt-4 grid gap-3 text-sm">
              <input className="rounded-xl border border-[var(--mc-surface-border)] px-3 py-2" placeholder="Product name" />
              <input className="rounded-xl border border-[var(--mc-surface-border)] px-3 py-2" placeholder="SKU code" />
              <select className="rounded-xl border border-[var(--mc-surface-border)] px-3 py-2">
                <option>Fruit</option>
                <option>Vegetable</option>
              </select>
              <button type="button" className="rounded-xl bg-[var(--mc-orange)] px-4 py-2 font-semibold text-white">
                Add SKU (UI only)
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-[var(--mc-surface-border)] bg-white p-5">
            <h2 className="text-xl font-semibold">Inventory Snapshot</h2>
            <div className="mt-3 space-y-2 text-sm">
              {products.slice(0, 6).map((product) => (
                <div key={product.id} className="flex items-center justify-between rounded-lg bg-[var(--mc-cream)] px-3 py-2">
                  <span>{product.name}</span>
                  <span className="font-semibold">{product.stockByOption["1kg"]} x 1kg packs</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}