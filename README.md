# BM Coaching

Web de coaching hecha con **Next.js 14**, **Tailwind CSS**, **Supabase** (cuentas y reservas) y **Stripe** (pagos).

## Qué incluye

- **Página principal**: hero, servicios, cómo funciona, sobre mí, planes y precios, testimonios y formulario de contacto.
- **Área de clientes** (`/login`, `/panel`): registro, inicio de sesión, reservar sesiones (fecha y hora), cancelar y ver el historial.
- **Pagos** (`/api/checkout`): Stripe Checkout para cada plan (el mensual como suscripción) y página `/gracias`.
- **Contacto** (`/api/contact`): valida y guarda los mensajes en Supabase.
- **Webhook de Stripe** (`/api/webhooks/stripe`): registra los pagos completados en la tabla `payments`.

## Ponerla en marcha

```bash
npm install
npm run dev
```

Abre http://localhost:3000. **Funciona sin configurar nada** en modo demo:
las cuentas y reservas se guardan en el navegador y el pago se simula.

## Conectar servicios reales

1. Copia `.env.example` a `.env.local` y rellena las claves.
2. **Supabase**: crea un proyecto, ejecuta `supabase/schema.sql` en el SQL Editor y copia
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.
3. **Stripe**: copia `STRIPE_SECRET_KEY`. Crea un webhook a `https://tu-dominio/api/webhooks/stripe`
   con el evento `checkout.session.completed` y copia `STRIPE_WEBHOOK_SECRET`.

Los precios y planes se editan en `src/lib/plans.ts`; los textos de la portada en `src/app/page.tsx`.

## Publicar

Sube el repositorio a [Vercel](https://vercel.com), añade las variables de entorno y despliega.

## Capturas

| Portada | Panel de cliente |
| --- | --- |
| ![Portada](capturas/1-portada.png) | ![Panel](capturas/4-panel.png) |

## Versión de demostración

`demo/index.html` es una copia de la web en un solo archivo (sin servidor), con reservas en el navegador
y pagos simulados. Sirve para enseñar la web antes de publicarla en Vercel.
