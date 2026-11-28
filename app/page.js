 "use client";
import Link from "next/link";
import { useLedger } from "../components/LedgerProvider";
import { localDate, money } from "../lib/dates";

export default function HomePage() {
  const { ready, entries, repayments } = useLedger();
  const today = localDate();
  if (!ready) return <p className="muted">Loading your ledger…</p>;
  const todays = entries.filter(e=>e.date===today);
  const earnings = todays.filter(e=>e.type==="earning");
  const total = earnings.reduce((s,e)=>s+Number(e.amount),0);
  const online = earnings.filter(e=>e.mode==="Online").reduce((s,e)=>s+Number(e.amount),0);
  const cash = earnings.filter(e=>e.mode==="Cash").reduce((s,e)=>s+Number(e.amount),0);
  const expenses = todays.filter(e=>e.type==="expense").reduce((s,e)=>s+Number(e.amount),0);
  const pending = entries.filter(e=>e.type==="borrow").reduce((sum,loan)=>sum+Math.max(0,Number(loan.amount)-repayments.filter(r=>r.loanId===loan.id).reduce((paid,r)=>paid+Number(r.amount),0)),0);
  const repayments = entries.filter((e)=>e.type === "borrow").reduce((sum, loan)=>sum, 0);
  const net = total-expenses;
  return <>
    <header className="mb-7 flex items-start justify-between"><div><p className="text-sm muted">Your daily money tracker</p><h1 className="mt-1 text-3xl font-black tracking-tight">Captain Ledger</h1><p className="mt-1 text-sm muted">{new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</p></div><span className="rounded-2xl border border-mint/20 bg-mint/10 px-3 py-2 text-xl">🛵</span></header>
    <section className="card mb-4 overflow-hidden p-5">
      <p className="text-sm font-semibold text-muted">Today's earnings</p>
      <p className="amount mt-2 text-4xl font-black">{money(total)}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-sky/10 p-3"><p className="text-xs text-sky">Online</p><p className="amount mt-1 text-xl font-bold">{money(online)}</p></div>
        <div className="rounded-xl bg-mint/10 p-3"><p className="text-xs text-mint">Cash</p><p className="amount mt-1 text-xl font-bold">{money(cash)}</p></div>
      </div>
    </section>
    <div className="mb-4 grid grid-cols-2 gap-3">
      <div className="card p-4"><p className="text-xs muted">Today's expenses</p><p className="amount mt-2 text-2xl font-extrabold text-coral">{money(expenses)}</p></div>
      <div className="card p-4"><p className="text-xs muted">Net profit today</p><p className="amount mt-2 text-2xl font-extrabold text-mint">{money(net)}</p></div>
    </div>
    <div className="card mb-5 flex items-center justify-between p-4"><div><p className="text-sm muted">Borrowed money pending</p><p className="amount mt-1 text-2xl font-extrabold">{money(pending)}</p></div><span className="text-2xl">🤝</span></div>
    <Link href="/add" className="btn-primary flex w-full items-center justify-center gap-2 text-lg no-underline"><span className="text-2xl leading-none">+</span> Add Entry</Link>
    <div className="mt-8 flex items-center justify-between"><h2 className="text-lg font-bold">Recent activity</h2><Link href="/history" className="text-sm font-bold text-mint no-underline">See all</Link></div>
    <div className="mt-3 space-y-2">
      {entries.slice(0,4).map(e=><div key={e.id} className="card flex items-center justify-between p-3"><div><p className="font-semibold capitalize">{e.type==="earning" ? e.source+" earning" : e.type==="borrow" ? `${e.lender} · borrowed` : e.category || e.type}</p><p className="mt-1 text-xs muted">{e.date} {e.mode ? `· ${e.mode}` : ""}</p></div><p className={`amount font-bold ${e.type==="earning"?"text-mint":e.type==="expense"?"text-coral":""}`}>{e.type==="expense"?"−":"+"}{money(e.amount)}</p></div>)}
      {!entries.length && <p className="muted text-sm">Your entries will show up here.</p>}
    </div>
  </>;
}
