"use client";

/**
 * Capa de datos del panel de cliente.
 * - Con Supabase configurado: autenticación y reservas reales.
 * - Sin Supabase: "modo demo" guardado en localStorage del navegador.
 */
import { isSupabaseConfigured } from "./config";
import { supabaseBrowser } from "./supabase";

export type User = { id: string; email: string; name?: string };
export type Booking = {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  topic: string;
  status: "confirmada" | "cancelada";
  created_at: string;
};

const DEMO_USER = "bm_demo_user";
const DEMO_BOOKINGS = "bm_demo_bookings";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const demoMode = !isSupabaseConfigured;

export async function getUser(): Promise<User | null> {
  if (demoMode) return read<User | null>(DEMO_USER, null);
  const { data } = await supabaseBrowser().auth.getUser();
  if (!data.user) return null;
  return {
    id: data.user.id,
    email: data.user.email ?? "",
    name: (data.user.user_metadata?.name as string) ?? undefined,
  };
}

export async function signIn(email: string, password: string): Promise<void> {
  if (demoMode) {
    if (password.length < 6) throw new Error("La contraseña debe tener al menos 6 caracteres.");
    const prev = read<User | null>(DEMO_USER, null);
    localStorage.setItem(
      DEMO_USER,
      JSON.stringify({ id: "demo", email, name: prev?.email === email ? prev.name : undefined }),
    );
    return;
  }
  const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password });
  if (error) throw new Error(traducir(error.message));
}

export async function signUp(name: string, email: string, password: string): Promise<string | null> {
  if (demoMode) {
    if (password.length < 6) throw new Error("La contraseña debe tener al menos 6 caracteres.");
    localStorage.setItem(DEMO_USER, JSON.stringify({ id: "demo", email, name }));
    return null;
  }
  const { data, error } = await supabaseBrowser().auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error) throw new Error(traducir(error.message));
  return data.session ? null : "Revisa tu email para confirmar la cuenta y luego inicia sesión.";
}

export async function signOut(): Promise<void> {
  if (demoMode) {
    localStorage.removeItem(DEMO_USER);
    return;
  }
  await supabaseBrowser().auth.signOut();
}

export async function listBookings(): Promise<Booking[]> {
  if (demoMode) return read<Booking[]>(DEMO_BOOKINGS, []).sort(byDate);
  const { data, error } = await supabaseBrowser()
    .from("bookings")
    .select("id,date,time,topic,status,created_at")
    .order("date", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Booking[];
}

export async function createBooking(input: { date: string; time: string; topic: string }) {
  const existing = await listBookings();
  if (existing.some((b) => b.status === "confirmada" && b.date === input.date && b.time === input.time)) {
    throw new Error("Ya tienes una sesión reservada en esa fecha y hora.");
  }
  if (demoMode) {
    const booking: Booking = {
      id: crypto.randomUUID(),
      ...input,
      status: "confirmada",
      created_at: new Date().toISOString(),
    };
    localStorage.setItem(DEMO_BOOKINGS, JSON.stringify([...existing, booking]));
    return;
  }
  const user = await getUser();
  const { error } = await supabaseBrowser()
    .from("bookings")
    .insert({ ...input, user_id: user?.id, status: "confirmada" });
  if (error) throw new Error(error.message);
}

export async function cancelBooking(id: string) {
  if (demoMode) {
    const list = read<Booking[]>(DEMO_BOOKINGS, []).map((b) =>
      b.id === id ? { ...b, status: "cancelada" as const } : b,
    );
    localStorage.setItem(DEMO_BOOKINGS, JSON.stringify(list));
    return;
  }
  const { error } = await supabaseBrowser().from("bookings").update({ status: "cancelada" }).eq("id", id);
  if (error) throw new Error(error.message);
}

function byDate(a: Booking, b: Booking) {
  return `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`);
}

function traducir(msg: string) {
  if (/invalid login/i.test(msg)) return "Email o contraseña incorrectos.";
  if (/already registered/i.test(msg)) return "Ese email ya está registrado.";
  if (/email not confirmed/i.test(msg)) return "Confirma tu email antes de iniciar sesión.";
  return msg;
}
