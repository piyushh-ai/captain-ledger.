 "use client";
import { useMemo, useState } from "react";
import EntryForm from "../../components/EntryForm";
import { useLedger } from "../../components/LedgerProvider";
import { money, prettyDate, localDate } from "../../lib/dates";

export default function HistoryPage() {
  const { ready, entries, updateEntry, deleteEntry } = useLedger();
  const [from,setFrom] = useState("");
  const [to,setTo] = useState("");
  const [editing,setEditing] = useState(null);
  const filtered = useMemo(()=>entries.filter(e=>(!from||e.date>=from)&&(!to||e.date<=to)).sort((a,b)=>b.date.localeCompare(a.date)),[entries,from,to]);
  const groups = filtered.reduce((acc,e)=>{(acc[e.date] ||= []).push(e); return acc;},{});
  const remove = (id) => { if(confirm("Delete this entry? This cannot be undone.")) deleteEntry(id); };
  if(!ready) return <p className="muted">Loading history…</p>;
  return <>
    <header className="mb-6"><p className="text-sm muted">Every trip, expense and loan</p><h1 className="mt-1 text-3xl font-black">History</h1></header>
    <div className="card mb-5 grid grid-cols-2 gap-3 p-4"><div><label className="field-label">From date</label><input type="date" value={from} onChange={e=>setFrom(e.target.value)} /></div><div><label className="field-label">To date</label><input type="date" value={to} onChange={e=>setTo(e.target.value)} /></div><button className="col-span-2 text-left text-xs font-bold text-mint" onClick={()=>{setFrom("");setTo("");}}>Clear date filter</button></div>
    {editing && <div className="card mb-5 p-4"><h2 className="mb-4 text-lg font-bold">Edit entry</h2><EntryForm initial={editing} onSave={changes=>{updateEntry(editing.id,changes);setEditing(null);}} onCancel={()=>setEditing(null)} /></div>}
    {Object.keys(groups).length===0 && <div className="card p-6 text-center muted">No entries in this date range.</div>}
    <div className="space-y-5">{Object.entries(groups).map(([date,items])=>{
      const online=items.filter(e=>e.type==="earning"&&e.mode==="Online").reduce((s,e)=>s+e.amount,0);
      const cash=items.filter(e=>e.type==="earning"&&e.mode==="Cash").reduce((s,e)=>s+e.amount,0);
      const expense=items.filter(e=>e.type==="expense").reduce((s,e)=>s+e.amount,0);
      const net=online+cash-expense;
      return <section key={date}><div className="mb-2 flex items-center justify-between"><h2 className="font-bold">{prettyDate(date)}</h2><span className="text-xs muted">{items.length} entries</span></div>
        <div className="mb-2 grid grid-cols-4 gap-1 rounded-xl bg-panel p-2 text-center"><div><p className="text-[10px] muted">Online</p><p className="text-xs font-bold">{money(online)}</p></div><div><p className="text-[10px] muted">Cash</p><p className="text-xs font-bold">{money(cash)}</p></div><div><p className="text-[10px] muted">Expense</p><p className="text-xs font-bold text-coral">{money(expense)}</p></div><div><p className="text-[10px] muted">Net</p><p className="text-xs font-bold text-mint">{money(net)}</p></div></div>
        <div className="space-y-2">{items.map(e=><div key={e.id} className="card flex items-center gap-2 p-3"><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{e.type==="earning"?`${e.source} · ${e.mode}`:e.type==="expense"?e.category:e.type==="borrow"?`${e.lender} · borrowed`:"Repayment"}</p><p className="mt-1 truncate text-xs muted">{e.note||e.purpose||e.type}</p></div><p className={`amount text-sm font-bold ${e.type==="earning"?"text-mint":e.type==="expense"?"text-coral":""}`}>{e.type==="expense"?"−":"+"}{money(e.amount)}</p><button className="btn-secondary px-2 py-2 text-xs" onClick={()=>setEditing(e)}>Edit</button><button className="btn-danger" onClick={()=>remove(e.id)}>Del</button></div>)}</div>
      </section>;
    })}</div>
  </>;
}
