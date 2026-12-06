"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#planes", label: "Planes" },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-brand-900">
          BM <span className="text-brand-600">Coaching</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-slate-600 hover:text-brand-700">
              {l.label}
            </Link>
          ))}
          <Link href="/panel" className="btn-primary">
            Área de clientes
          </Link>
        </div>
        <button className="md:hidden" aria-label="Abrir menú" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="container-x flex flex-col gap-3 py-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-slate-700">
                {l.label}
              </Link>
            ))}
            <Link href="/panel" onClick={() => setOpen(false)} className="btn-primary">
              Área de clientes
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
