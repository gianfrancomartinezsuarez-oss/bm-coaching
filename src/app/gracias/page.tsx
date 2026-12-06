import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { getPlan } from "@/lib/plans";

export default function GraciasPage({ searchParams }: { searchParams: { plan?: string; demo?: string } }) {
  const plan = searchParams.plan ? getPlan(searchParams.plan) : undefined;
  return (
    <div className="container-x flex justify-center py-24">
      <div className="card max-w-lg text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-600" />
        <h1 className="mt-4 text-2xl font-bold text-brand-900">¡Gracias por tu compra!</h1>
        <p className="mt-2 text-slate-600">
          {plan ? (
            <>Has contratado <strong>{plan.name}</strong>. </>
          ) : null}
          Ya puedes reservar tu primera sesión desde el área de clientes.
        </p>
        {searchParams.demo && (
          <p className="mt-3 text-xs text-amber-700">Pago simulado (Stripe no está configurado).</p>
        )}
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/panel" className="btn-primary">Reservar sesión</Link>
          <Link href="/" className="btn-outline">Volver al inicio</Link>
        </div>
      </div>
    </div>
  );
}
