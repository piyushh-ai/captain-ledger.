// Persistence adapter: replace this module with MongoDB-backed methods later.
// Keep UI components dependent on this small data contract, not localStorage directly.
const STORAGE_KEY = "captain-ledger-v1";

export function loadLedger() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveLedger(data) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function createInitialData() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = yesterday.getFullYear();
  const m = String(yesterday.getMonth() + 1).padStart(2, "0");
  const d = String(yesterday.getDate()).padStart(2, "0");
  const date = `${y}-${m}-${d}`;

  return {
    entries: [
      { id: "seed-earning-168", type: "earning", source: "Rapido", amount: 168, mode: "Online", date, note: "Starting balance" },
      { id: "seed-borrow-750", type: "borrow", lender: "Mom", amount: 750, purpose: "Petrol", repaid: 0, date },
      { id: "seed-borrow-450", type: "borrow", lender: "Mom", amount: 450, purpose: "Phone holder", repaid: 0, date }
    ],
    repayments: []
  };
}
