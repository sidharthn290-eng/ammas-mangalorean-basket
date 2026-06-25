export function isMumbaiPincode(pincode: string): boolean {
  return /^400\d{3}$/.test(pincode.trim());
}

export function estimateShippingInr(totalPacks: number, slot: "morning" | "evening") {
  const base = 35;
  const packComponent = totalPacks * 8;
  const slotComponent = slot === "evening" ? 10 : 0;
  return base + packComponent + slotComponent;
}