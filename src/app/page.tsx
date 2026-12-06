import Link from "next/link";
import { Brain, Briefcase, CalendarCheck, HeartHandshake, Quote, Target, Video } from "lucide-react";
import Pricing from "@/components/Pricing";
import ContactForm from "@/components/ContactForm";

const services = [
  {
    icon: Target,
    title: "Coaching personal",
    text: "Define metas claras, supera bloqueos y crea hábitos que te acerquen a la vida que quieres.",
  },
  {
    icon: Briefcase,
    title: "Coaching profesional",
    text: "Impulsa tu carrera: liderazgo, cambio de trabajo, productividad y toma de decisiones.",
  },
  {
    icon: Brain,
    title: "Mentalidad y confianza",
    text: "Trabaja tu autoestima, gestiona el estrés y desarrolla una mentalidad de crecimiento.",
  },
];

const steps = [
  { icon: HeartHandshake, title: "1. Sesión de descubrimiento", text: "Hablamos de tu situación y tus objetivos." },
  { icon: CalendarCheck, title: "2. Plan a tu medida", text: "Diseñamos un plan con acciones concretas." },
  { icon: Video, title: "3. Sesiones online", text: "Avanzamos juntos con seguimiento continuo." },
];


export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
              Coaching online · 100% personalizado
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-brand-900 md:text-5xl">
              Convierte tus metas en <span className="text-brand-600">resultados reales</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600">
              Te acompaño a descubrir tu potencial, tomar mejores decisiones y avanzar con un plan claro,
              a tu ritmo y desde donde estés.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#planes" className="btn-primary">Ver planes</Link>
              <Link href="/panel" className="btn-outline">Reservar sesión</Link>
            </div>
            <div className="mt-10 flex gap-8 text-sm">
              <div><p className="text-2xl font-bold text-brand-900">100%</p><p className="text-slate-500">online</p></div>
              <div><p className="text-2xl font-bold text-brand-900">60 min</p><p className="text-slate-500">por sesión</p></div>
              <div><p className="text-2xl font-bold text-brand-900">1 a 1</p><p className="text-slate-500">personalizado</p></div>
            </div>
          </div>
          <div className="card mx-auto w-full max-w-md bg-white/80">
            <p className="text-sm font-semibold text-brand-700">Tu próxima sesión</p>
            <div className="mt-4 space-y-3">
              {["Definir objetivo principal", "Identificar bloqueos", "Plan de acción semanal"].map((t, i) => (
                <div key={t} className="flex items-center gap-3 rounded-xl bg-brand-50 p-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm text-slate-700">{t}</span>
                </div>
              ))}
            </div>
            <Link href="/panel" className="btn-primary mt-6 w-full">Reservar ahora</Link>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="container-x scroll-mt-20 py-20">
        <h2 className="text-center text-3xl font-bold text-brand-900">¿En qué te puedo ayudar?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Programas diseñados para cada etapa de tu desarrollo personal y profesional.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card">
              <Icon className="h-9 w-9 rounded-lg bg-brand-50 p-2 text-brand-600" />
              <h3 className="mt-4 text-lg font-semibold text-brand-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon className="h-6 w-6 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-brand-900">{title}</p>
                <p className="text-sm text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre mí */}
      <section id="sobre-mi" className="scroll-mt-20 bg-brand-900 py-20 text-white">
        <div className="container-x grid items-center gap-10 md:grid-cols-[1fr_2fr]">
          <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-brand-600 text-5xl font-bold">
            BM
          </div>
          <div>
            <h2 className="text-3xl font-bold">Sobre mí</h2>
            <p className="mt-4 text-brand-100">
              Acompaño a personas y profesionales en procesos de cambio. Mi enfoque combina herramientas de
              coaching y planificación práctica para que cada sesión se traduzca en acciones concretas.
            </p>
            <p className="mt-3 text-brand-100">
              Creo que todos tenemos las respuestas dentro; mi trabajo es ayudarte a encontrarlas y a
              ponerlas en marcha.
            </p>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="container-x scroll-mt-20 py-20">
        <h2 className="text-center text-3xl font-bold text-brand-900">Planes y precios</h2>
        <p className="mx-auto mb-12 mt-3 max-w-2xl text-center text-slate-600">
          Elige el formato que mejor se adapta a ti. Pago seguro con tarjeta.
        </p>
        <Pricing />
      </section>

      {/* Testimonios */}
      <section id="testimonios" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="container-x">
          <h2 className="text-center text-3xl font-bold text-brand-900">Lo que dicen mis clientes</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Las opiniones de las personas que han trabajado conmigo aparecerán aquí.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <figure key={n} className="rounded-2xl border-2 border-dashed border-slate-300 p-6 text-sm text-slate-400">
                <Quote className="h-6 w-6" />
                <p className="mt-3">Espacio para el testimonio de un cliente real.</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="container-x scroll-mt-20 py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-3xl font-bold text-brand-900">Hablemos</h2>
          <p className="mb-10 mt-3 text-center text-slate-600">
            ¿Tienes dudas? Escríbeme y te respondo en menos de 24 horas.
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
