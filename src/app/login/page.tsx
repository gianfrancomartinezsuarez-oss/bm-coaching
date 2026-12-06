"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { demoMode, signIn, signUp } from "@/lib/store";
import DemoNotice from "@/components/DemoNotice";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "registro">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    setLoading(true);
    setError("");
    setInfo("");
    try {
      if (mode === "login") {
        await signIn(email, password);
        router.push("/panel");
      } else {
        const msg = await signUp(String(f.get("name")), email, password);
        if (msg) {
          setInfo(msg);
          setMode("login");
        } else {
          router.push("/panel");
        }
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-x flex justify-center py-16">
      <div className="w-full max-w-md">
        {demoMode && <DemoNotice />}
        <div className="card">
          <h1 className="text-2xl font-bold text-brand-900">
            {mode === "login" ? "Accede a tu cuenta" : "Crea tu cuenta"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {mode === "login" ? "Gestiona tus sesiones de coaching." : "Empieza a reservar tus sesiones."}
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            {mode === "registro" && (
              <div>
                <label className="label" htmlFor="name">Nombre</label>
                <input id="name" name="name" required className="input" />
              </div>
            )}
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="input" autoComplete="email" />
            </div>
            <div>
              <label className="label" htmlFor="password">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                className="input"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            {info && <p className="text-sm text-brand-700">{info}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "login" ? "Entrar" : "Crear cuenta"}
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-600">
            {mode === "login" ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
            <button
              className="font-semibold text-brand-700 hover:underline"
              onClick={() => {
                setMode(mode === "login" ? "registro" : "login");
                setError("");
              }}
            >
              {mode === "login" ? "Regístrate" : "Inicia sesión"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
