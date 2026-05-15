"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const SERVICES = [
  "Termite Control",
  "Cockroach Control",
  "Bed Bug Treatment",
  "Rodent / Rat Control",
  "Mosquito Control",
  "Wood Borer",
  "Bird / Lizard",
  "Sanitization",
  "Other"
];

export default function LeadForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pincode: "",
    service: SERVICES[0],
    message: ""
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error("Network");
      setStatus("ok");
      setForm({ name: "", phone: "", pincode: "", service: SERVICES[0], message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "ok") {
    return (
      <div className="rounded-2xl border border-primary-200 bg-primary-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-primary-600" />
        <p className="mt-3 font-semibold text-primary-900">Request received!</p>
        <p className="mt-1 text-sm text-primary-700">Our team will call you within 30 minutes.</p>
        <button onClick={() => setStatus("idle")} className="mt-4 text-sm font-medium text-primary-700 underline">
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
      <div className="grid gap-1.5">
        <label className="text-xs font-medium text-primary-700">Your Name</label>
        <input
          name="name" required value={form.name} onChange={onChange} placeholder="Rahul Sharma"
          className="rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>
      <div className="grid gap-1.5">
        <label className="text-xs font-medium text-primary-700">Mobile (10-digit)</label>
        <input
          name="phone" required pattern="\d{10}" inputMode="numeric" value={form.phone} onChange={onChange} placeholder="98765 43210"
          className="rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>
      <div className="grid gap-1.5">
        <label className="text-xs font-medium text-primary-700">Pincode</label>
        <input
          name="pincode" required pattern="\d{6}" inputMode="numeric" value={form.pincode} onChange={onChange} placeholder="201301"
          className="rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>
      <div className="grid gap-1.5">
        <label className="text-xs font-medium text-primary-700">Service Needed</label>
        <select
          name="service" value={form.service} onChange={onChange}
          className="rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        >
          {SERVICES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className={`grid gap-1.5 ${compact ? "" : "sm:col-span-2"}`}>
        <label className="text-xs font-medium text-primary-700">Brief description (optional)</label>
        <textarea
          name="message" value={form.message} onChange={onChange} rows={3} placeholder="e.g., termite in wooden almirah"
          className="rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>
      <div className={`flex flex-wrap items-center gap-3 ${compact ? "" : "sm:col-span-2"}`}>
        <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
          {status === "loading"
            ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>)
            : (<><Send className="h-4 w-4" /> Get Free Inspection</>)}
        </button>
        {status === "error" && <p className="text-xs text-red-600">Couldn't send. Please call directly.</p>}
        <p className="text-xs text-primary-500">No spam. We call within 30 mins.</p>
      </div>
    </form>
  );
}
