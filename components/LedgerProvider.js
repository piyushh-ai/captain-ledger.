 "use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createInitialData, loadLedger, saveLedger } from "../lib/storage";

const LedgerContext = createContext(null);

export function LedgerProvider({ children }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = loadLedger();
    setData(stored || createInitialData());
  }, []);

  useEffect(() => {
    if (data) saveLedger(data);
  }, [data]);

  const api = useMemo(() => ({
    ready: Boolean(data),
    entries: data?.entries || [],
    repayments: data?.repayments || [],
    addEntry: (entry) => setData(prev => ({ ...prev, entries: [{ ...entry, id: crypto.randomUUID() }, ...prev.entries] })),
    updateEntry: (id, changes) => setData(prev => ({ ...prev, entries: prev.entries.map(e => e.id === id ? { ...e, ...changes } : e) })),
    deleteEntry: (id) => setData(prev => ({ ...prev, entries: prev.entries.filter(e => e.id !== id) })),
    addRepayment: (loanId, amount, date, note) => setData(prev => ({
      ...prev,
      repayments: [...prev.repayments, { id: crypto.randomUUID(), loanId, amount: Number(amount), date, note: note || "" }]
    })),
    deleteRepayment: (id) => setData(prev => ({ ...prev, repayments: prev.repayments.filter(r => r.id !== id) }))
  }), [data]);

  return <LedgerContext.Provider value={api}>{children}</LedgerContext.Provider>;
}

export function useLedger() {
  const value = useContext(LedgerContext);
  if (!value) throw new Error("useLedger must be used inside LedgerProvider");
  return value;
}
