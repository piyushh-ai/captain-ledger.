 "use client";
import { useEffect, useState } from "react";
import { localDate } from "../lib/dates";

const blank = { type:"earning", source:"Rapido", amount:"", mode:"Online", date:localDate(), category:"Petrol", note:"", lender:"Mom", purpose:"" };

export default function EntryForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial ? { ...blank, ...initial, amount:String(initial.amount) } : blank);
  useEffect(() => { if (initial) setForm({ ...blank, ...initial, amount:String(initial.amount) }); }, [initial]);
  const set = (key, value) => setForm(prev => ({...prev,[key]:value}));
  const submit = (e) => {
    e.preventDefault();
    if (!Number(form.amount) || Number(form.amount) <= 0) return alert("Please enter an amount greater than zero.");
    onSave({ ...form, amount:Number(form.amount), type:form.type.toLowerCase() });
  };
  const isEarning = form.type === "earning";
  const isExpense = form.type === "expense";
  const isBorrow = form.type === "borrow";
  return <form onSubmit={submit} className="space-y-5">
    <div>
      <label className="field-label">Entry type</label>
      <div className="grid grid-cols-4 gap-2">
        {["earning","expense","borrow","repay"].map(type => <button type="button" key={type} onClick={()=>set("type",type)} className={`rounded-xl border px-1 py-3 text-xs font-bold capitalize ${form.type===type ? "border-mint bg-mint/10 text-mint" : "border-line bg-ink text-muted"}`}>{type}</button>)}
      </div>
    </div>
    {isEarning && <>
      <div><label className="field-label">Earning source</label><select value={form.source} onChange={e=>set("source",e.target.value)}><option>Rapido</option><option>Uber</option><option>Other</option></select></div>
      <div><label className="field-label">Payment mode</label><div className="grid grid-cols-2 gap-2">{["Online","Cash"].map(mode=><button type="button" key={mode} onClick={()=>set("mode",mode)} className={`btn-secondary ${form.mode===mode ? "border-mint text-mint" : ""}`}>{mode}</button>)}</div></div>
    </>}
    {isExpense && <div><label className="field-label">Expense category</label><select value={form.category} onChange={e=>set("category",e.target.value)}><option>Petrol</option><option>Phone Holder</option><option>Other</option></select></div>}
    {isBorrow && <>
      <div><label className="field-label">Lender name</label><input value={form.lender} onChange={e=>set("lender",e.target.value)} placeholder="e.g. Mom" required /></div>
      <div><label className="field-label">Borrowed for (optional)</label><input value={form.purpose} onChange={e=>set("purpose",e.target.value)} placeholder="e.g. Petrol" /></div>
    </>}
    {form.type === "repay" && <p className="rounded-xl border border-line bg-ink p-3 text-sm text-muted">To repay a specific loan, use the Borrow page and choose “Repay”.</p>}
    <div><label className="field-label">Amount (₹)</label><input inputMode="decimal" type="number" min="1" step="1" value={form.amount} onChange={e=>set("amount",e.target.value)} placeholder="0" required /></div>
    <div><label className="field-label">Date</label><input type="date" value={form.date} onChange={e=>set("date",e.target.value)} required /></div>
    <div><label className="field-label">Note (optional)</label><textarea value={form.note} onChange={e=>set("note",e.target.value)} placeholder="Add a short note..." /></div>
    <div className="flex gap-2"><button className="btn-primary flex-1" type="submit">{initial ? "Save changes" : "Save entry"}</button>{onCancel && <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>}</div>
  </form>;
}
