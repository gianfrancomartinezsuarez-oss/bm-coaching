import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getPlan } from "@/lib/plans";
import { SITE_URL } from "@/lib/config";

export async function POST(req: Request) {
  const { planId, email } = (await req.json().catch(() => ({}))) as { planId?: string; email?: string };
  const plan = planId ? getPlan(planId) : undefined;
  if (!plan) return NextResponse.json({ error: "Plan no válido." }, { status: 400 });

  const origin = req.headers.get("origin") || SITE_URL;

  // Sin Stripe configurado: simulamos el pago para poder probar el flujo.
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ url: `${origin}/gracias?plan=${plan.id}&demo=1` });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const recurring = plan.id === "mensual";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: recurring ? "subscription" : "payment",
      customer_email: email || undefined,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: plan.price * 100,
            product_data: { name: `BM Coaching · ${plan.name}`, description: plan.description },
            ...(recurring ? { recurring: { interval: "month" as const } } : {}),
          },
        },
      ],
      metadata: { plan: plan.id },
      success_url: `${origin}/gracias?plan=${plan.id}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#planes`,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json({ error: "No se pudo iniciar el pago." }, { status: 500 });
  }
}
