import { Info } from "lucide-react";

export default function DemoNotice() {
  return (
    <div className="mb-6 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
      <Info className="h-4 w-4 shrink-0" />
      <p>
        <strong>Modo demo:</strong> los datos se guardan solo en este navegador. Configura Supabase en{" "}
        <code>.env.local</code> para usar cuentas y reservas reales.
      </p>
    </div>
  );
}
