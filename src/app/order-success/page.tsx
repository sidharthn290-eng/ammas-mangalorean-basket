import Link from "next/link";

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const params = await searchParams;
  const orderId = params.orderId ?? "MC-NA";

  return (
    <div className="grid min-h-screen place-items-center bg-[var(--mc-shell)] px-4">
      <main className="w-full max-w-lg rounded-2xl border border-[var(--mc-surface-border)] bg-white p-8 text-center">
        <p className="mx-auto mb-3 w-fit rounded-full bg-[#eaf8f0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--mc-primary)]">
          Booking Confirmed
        </p>
        <h1 className="font-display text-3xl">Thank you for your order</h1>
        <p className="mt-3 text-sm text-[var(--mc-muted)]">
          Your booking has been recorded with reference <span className="font-semibold">{orderId}</span>. Payment gateway and live shipment tracking will be connected in upcoming phases.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="rounded-xl bg-[var(--mc-primary)] px-4 py-3 text-sm font-semibold text-white">
            Continue Shopping
          </Link>
          <Link href="/admin" className="rounded-xl border border-[var(--mc-surface-border)] px-4 py-3 text-sm font-semibold">
            Open Admin Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}