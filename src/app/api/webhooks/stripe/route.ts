import { NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) return NextResponse.json({ error: "Stripe no configurado." }, { status: 501 });

  const stripe = new Stripe(key);
  const signature = req.headers.get("stripe-signature") ?? "";
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), signature, secret);
  } catch {
    return NextResponse.json({ error: "Firma no válida." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const s = event.data.object as Stripe.Checkout.Session;
    const db = supabaseAdmin();
    if (db) {
      const { error } = await db.from("payments").upsert(
        {
          stripe_session_id: s.id,
          email: s.customer_details?.email ?? s.customer_email,
          plan: s.metadata?.plan,
          amount: (s.amount_total ?? 0) / 100,
          currency: s.currency,
          status: s.payment_status,
        },
        { onConflict: "stripe_session_id" },
      );
      if (error) console.error("[stripe webhook]", error.message);
    }
  }

  return NextResponse.json({ received: true });
}
