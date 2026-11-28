 "use client";
import { useState } from "react";
import { useLedger } from "../../components/LedgerProvider";
import { localDate, money, prettyDate } from "../../lib/dates";

export default function BorrowPage() {
  const { ready, entries, repayments, addEntry, addRepayment, deleteRepayment } = useLedger();
  const [showAdd,setShowAdd]=useState(false);
  const [loan,setLoan]=useState(null);
  const [amount,setAmount]=useState("");
  const [date,setDate]=useState(localDate());
  const [note,setNote]=useState("");
  const loans=entries.filter(e=>e.type==="borrow");
  const paidFor=(id)=>repayments.filter(r=>r.loanId===id).reduce((s,r)=>s+Number(r.amount),0);
  const repay=(e)=>{e.preventDefault();const value=Number(amount);const remaining=loan.amount-paidFor(loan.id);if(value<=0||value>remaining)return alert("Enter a repayment up to the remaining balance.");addRepayment(loan.id,value,date,note);setLoan(null);setAmount("");setNote("");};
  if(!ready)return <p className="muted">Loading loans…</p>;
  const total=loans.reduce((s,l)=>s+l.amount-paidFor(l.id),0);
  return <>
    <header className="mb-6"><p className="text-sm muted">Keep track of money you owe</p><h1 className="mt-1 text-3xl font-black">Borrow & repay</h1></header>
    <div className="card mb-5 p-5"><p className="text-sm muted">Total remaining</p><p className="amount mt-2 text-4xl font-black">{money(total)}</p><p className="mt-2 text-xs muted">{loans.length} loan records</p></div>
    <button className="btn-primary mb-5 w-full" onClick={()=>setShowAdd(v=>!v)}>+ Add borrowed money</button>
    {showAdd&&<form className="card mb-5 space-y-4 p-4" onSubmit={e=>{e.preventDefault();const fd=new FormData(e.currentTarget);const amount=Number(fd.get("amount"));if(amount<=0)return;addEntry({type:"borrow",lender:fd.get("lender"),purpose:fd.get("purpose"),amount,repaid:0,date:fd.get("date")});setShowAdd(false);}}><div><label className="field-label">Lender</label><input name="lender" defaultValue="Mom" required /></div><div><label className="field-label">Amount (₹)</label><input name="amount" type="number" min="1" required placeholder="0" /></div><div><label className="field-label">Purpose</label><input name="purpose" placeholder="e.g. Petrol" /></div><div><label className="field-label">Date</label><input name="date" type="date" defaultValue={localDate()} required /></div><div className="flex gap-2"><button className="btn-primary flex-1">Save loan</button><button type="button" className="btn-secondary" onClick={()=>setShowAdd(false)}>Cancel</button></div></form>}
    {loan&&<form onSubmit={repay} className="card mb-5 space-y-4 p-4"><div className="flex justify-between"><h2 className="font-bold">Repay {loan.lender}</h2><button type="button" className="muted" onClick={()=>setLoan(null)}>✕</button></div><p className="text-sm muted">Remaining: {money(loan.amount-paidFor(loan.id))}</p><div><label className="field-label">Repayment amount (₹)</label><input type="number" min="1" max={loan.amount-paidFor(loan.id)} value={amount} onChange={e=>setAmount(e.target.value)} required /></div><div><label className="field-label">Date</label><input type="date" value={date} onChange={e=>setDate(e.target.value)} required /></div><div><label className="field-label">Note (optional)</label><input value={note} onChange={e=>setNote(e.target.value)} placeholder="Cash / UPI..." /></div><button className="btn-primary w-full">Save repayment</button></form>}
    <div className="space-y-3">{loans.map(l=>{const paid=paidFor(l.id),remaining=l.amount-paid;return <section className="card p-4" key={l.id}><div className="flex items-start justify-between"><div><p className="text-lg font-bold">{l.lender}</p><p className="mt-1 text-xs muted">{l.purpose||"Personal loan"} · {prettyDate(l.date)}</p></div><span className={`pill ${remaining===0?"bg-mint/10 text-mint":"bg-coral/10 text-coral"}`}>{remaining===0?"Paid":"Pending"}</span></div><div className="mt-4 grid grid-cols-3 gap-2"><div><p className="text-[10px] muted">Taken</p><p className="amount text-sm font-bold">{money(l.amount)}</p></div><div><p className="text-[10px] muted">Repaid</p><p className="amount text-sm font-bold text-mint">{money(paid)}</p></div><div><p className="text-[10px] muted">Remaining</p><p className="amount text-sm font-bold">{money(remaining)}</p></div></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-ink"><div className="h-full rounded-full bg-mint" style={{width:`${Math.min(100,paid/l.amount*100)}%`}} /></div><button className="btn-secondary mt-4 w-full" disabled={remaining<=0} onClick={()=>{setLoan(l);setAmount("");}}>+ Add partial repayment</button>{repayments.filter(r=>r.loanId===l.id).map(r=><div key={r.id} className="mt-3 flex justify-between border-t border-line pt-2 text-xs"><span className="muted">{prettyDate(r.date)} · {r.note||"Repayment"}</span><span className="font-bold text-mint">{money(r.amount)} <button className="ml-2 text-coral" onClick={()=>{if(confirm("Delete this repayment?"))deleteRepayment(r.id);}}>×</button></span></div>)}</section>;})}</div>
  </>;
}
