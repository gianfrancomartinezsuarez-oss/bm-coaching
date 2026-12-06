"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CalendarDays, Clock, Loader2, LogOut, X } from "lucide-react";
import {
  type Booking,
  type User,
  cancelBooking,
  createBooking,
  demoMode,
  getUser,
  listBookings,
  signOut,
} from "@/lib/store";
import DemoNotice from "@/components/DemoNotice";

const TIMES = ["09:00", "10:00", "11:00", "12:00", "16:00", "17:00", "18:00", "19:00"];

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function formatDate(date: string) {
  const s = new Date(`${date}T00:00:00`).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function PanelPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const refresh = useCallback(async () => {
    setBookings(await listBookings());
  }, []);

  useEffect(() => {
    (async () => {
      const u = await getUser();
      if (!u) {
        router.replace("/login");
        return;
      }
      setUser(u);
      try {
        await refresh();
      } catch (e) {
        setError((e as Error).message);
      }
      setLoading(false);
    })();
  }, [router, refresh]);

  const { upcoming, past } = useMemo(() => {
    const t = today();
    const active = bookings.filter((b) => b.status === "confirmada");
    return {
      upcoming: active.filter((b) => b.date >= t),
      past: bookings.filter((b) => b.date < t || b.status === "cancelada"),
    };
  }, [bookings]);

  async function onBook(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const date = String(f.get("date"));
    const time = String(f.get("time"));
    const topic = String(f.get("topic") ?? "").trim();
    setError("");
    setOk("");
    if (date < today()) return setError("Elige una fecha a partir de hoy.");
    const day = new Date(`${date}T00:00:00`).getDay();
    if (day === 0) return setError("Los domingos no hay sesiones. Elige otro día.");
    setSaving(true);
    try {
      await createBooking({ date, time, topic });
      await refresh();
      form.reset();
      setOk(`Sesión reservada para el ${formatDate(date).toLowerCase()} a las ${time}.`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function onCancel(id: string) {
    if (!confirm("¿Seguro que quieres cancelar esta sesión?")) return;
    try {
      await cancelBooking(id);
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function onLogout() {
    await signOut();
    router.push("/");
  }

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      {demoMode && <DemoNotice />}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-900">Hola{user?.name ? `, ${user.name}` : ""} 👋</h1>
          <p className="text-sm text-slate-500">{user?.email}</p>
        </div>
        <button onClick={onLogout} className="btn-outline">
          <LogOut className="h-4 w-4" /> Cerrar sesión
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Próximas sesiones" value={upcoming.length} />
        <Stat label="Sesiones totales" value={bookings.filter((b) => b.status === "confirmada").length} />
        <div className="card flex flex-col justify-center">
          <p className="text-sm text-slate-500">¿Necesitas más sesiones?</p>
          <Link href="/#planes" className="mt-1 font-semibold text-brand-700 hover:underline">Ver planes →</Link>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_3fr]">
        <form onSubmit={onBook} className="card h-fit space-y-4">
          <h2 className="text-lg font-semibold text-brand-900">Reservar una sesión</h2>
          <div>
            <label className="label" htmlFor="date">Fecha</label>
            <input id="date" name="date" type="date" required min={today()} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="time">Hora</label>
            <select id="time" name="time" required className="input">
              {TIMES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="topic">Tema a trabajar (opcional)</label>
            <textarea id="topic" name="topic" rows={3} className="input" placeholder="Ej.: preparar una entrevista" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {ok && <p className="text-sm text-brand-700">{ok}</p>}
          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Confirmar reserva
          </button>
        </form>

        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-brand-900">Próximas sesiones</h2>
            {upcoming.length === 0 ? (
              <p className="card text-sm text-slate-500">Aún no tienes sesiones reservadas.</p>
            ) : (
              <ul className="space-y-3">
                {upcoming.map((b) => (
                  <BookingRow key={b.id} b={b} onCancel={() => onCancel(b.id)} />
                ))}
              </ul>
            )}
          </section>
          {past.length > 0 && (
            <section>
              <h2 className="mb-3 text-lg font-semibold text-brand-900">Historial</h2>
              <ul className="space-y-3 opacity-70">
                {past.map((b) => (
                  <BookingRow key={b.id} b={b} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold text-brand-900">{value}</p>
    </div>
  );
}

function BookingRow({ b, onCancel }: { b: Booking; onCancel?: () => void }) {
  return (
    <li className="card flex items-center justify-between gap-4 p-4">
      <div>
        <p className="flex items-center gap-2 font-medium text-brand-900">
          <CalendarDays className="h-4 w-4 text-brand-600" /> {formatDate(b.date)}
        </p>
        <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
          <Clock className="h-4 w-4" /> {b.time}
          {b.topic && <span className="truncate">· {b.topic}</span>}
        </p>
      </div>
      {b.status === "cancelada" ? (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">Cancelada</span>
      ) : onCancel ? (
        <button onClick={onCancel} className="btn-outline px-3 py-1.5 text-xs">
          <X className="h-3.5 w-3.5" /> Cancelar
        </button>
      ) : (
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700">Realizada</span>
      )}
    </li>
  );
}
