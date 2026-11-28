 "use client";
import { useRouter } from "next/navigation";
import EntryForm from "../../components/EntryForm";
import { useLedger } from "../../components/LedgerProvider";

export default function AddPage() {
  const { addEntry } = useLedger();
  const router = useRouter();
  return <><header className="mb-7"><p className="text-sm muted">Keep every rupee accounted for</p><h1 className="mt-1 text-3xl font-black">Add entry</h1></header><div className="card p-4"><EntryForm onSave={entry=>{ if(entry.type==="repay") return alert("Please use the Borrow page to select a loan to repay."); addEntry(entry); router.push("/"); }} /></div></>;
}
