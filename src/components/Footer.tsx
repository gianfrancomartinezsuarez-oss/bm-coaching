import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-100 bg-slate-50">
      <div className="container-x flex flex-col gap-4 py-10 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-brand-900">BM Coaching</span>. Todos los
          derechos reservados.
        </p>
        <div className="flex gap-6">
          <Link href="/#planes" className="hover:text-brand-700">Planes</Link>
          <Link href="/#contacto" className="hover:text-brand-700">Contacto</Link>
          <Link href="/login" className="hover:text-brand-700">Acceso clientes</Link>
        </div>
      </div>
    </footer>
  );
}
