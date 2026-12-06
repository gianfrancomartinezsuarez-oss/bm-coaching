"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudo enviar.");
      form.reset();
      setStatus("ok");
    } catch (err) {
      setError((err as Error).message);
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="card text-center">
        <p className="text-lg font-semibold text-brand-700">¡Gracias por escribir!</p>
        <p className="mt-1 text-sm text-slate-600">Te responderé en menos de 24 horas.</p>
        <button className="btn-outline mt-4" onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">Nombre</label>
          <input id="name" name="name" required className="input" placeholder="Tu nombre" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="input" placeholder="tu@email.com" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="message">¿En qué te puedo ayudar?</label>
        <textarea id="message" name="message" required rows={5} className="input" placeholder="Cuéntame un poco sobre tu objetivo..." />
      </div>
      {status === "error" && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Enviar mensaje
      </button>
    </form>
  );
}
