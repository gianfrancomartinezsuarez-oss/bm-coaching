"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { PLANS } from "@/lib/plans";

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function buy(planId: string) {
    setLoading(planId);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "No se pudo iniciar el pago.");
      window.location.href = data.url;
    } catch (e) {
      setError((e as Error).message);
      setLoading(null);
    }
  }

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={`card flex flex-col ${p.highlighted ? "border-brand-500 ring-2 ring-brand-100" : ""}`}
          >
            {p.highlighted && (
              <span className="mb-3 w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                Más elegido
              </span>
            )}
            <h3 className="text-lg font-semibold text-brand-900">{p.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{p.description}</p>
            <p className="mt-5">
              <span className="text-4xl font-bold text-brand-900">{p.price} €</span>
              <span className="ml-1 text-sm text-slate-500">{p.period}</span>
            </p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="h-4 w-4 shrink-0 text-brand-600" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => buy(p.id)}
              disabled={loading !== null}
              className={`mt-6 ${p.highlighted ? "btn-primary" : "btn-outline"}`}
            >
              {loading === p.id && <Loader2 className="h-4 w-4 animate-spin" />}
              Contratar
            </button>
          </div>
        ))}
      </div>
      {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
    </div>
  );
}
