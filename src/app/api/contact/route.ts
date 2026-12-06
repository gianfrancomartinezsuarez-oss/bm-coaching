import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Completa todos los campos." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "El email no es válido." }, { status: 400 });
  }
  if (message.length > 5000 || name.length > 200) {
    return NextResponse.json({ error: "El mensaje es demasiado largo." }, { status: 400 });
  }

  const db = supabaseAdmin();
  if (db) {
    const { error } = await db.from("contact_messages").insert({ name, email, message });
    if (error) {
      console.error("[contact]", error.message);
      return NextResponse.json({ error: "No se pudo enviar. Inténtalo más tarde." }, { status: 500 });
    }
  } else {
    console.log("[contact] Nuevo mensaje (modo demo):", { name, email, message });
  }

  return NextResponse.json({ ok: true });
}
