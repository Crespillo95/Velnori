# Velnori Web

Plataforma comercial para vender webs por sector con catálogo público, demos aisladas, panel admin y portal cliente.

## Stack

- `Next.js 15` + `React 19` + App Router
- `TypeScript`
- `Tailwind CSS`
- `Prisma + PostgreSQL`
- `NextAuth v5` con `Credentials`
- `Zod`
- `Nodemailer`

## Estado real del producto

- La oferta pública principal gira en torno a `home + catálogo + demos + formularios`.
- Las rutas de `/services` y `/services/[slug]` están despublicadas a propósito y responden con `404 noindex`.
- Existe una URL de alta interna en `/contratar`, pero ahora requiere sesión `ADMIN`.
- El portal cliente funciona sobre `user/project/subscription/invoice/files`.
- El backoffice es operativo, pero no todas las áreas tienen workflows completos.

## Rutas públicas activas

- `/`
- `/catalogo`
- `/catalogo/[sector]`
- `/demos/[sector]/[slug]`
- `/process`
- `/contact`
- `/quote`
- `/book`
- `/faq`
- `/politica-de-privacidad`
- `/aviso-legal`
- `/politica-de-cookies`
- `/legal/privacy`
- `/legal/legal-notice`
- `/legal/cookies`

## Rutas privadas

### Auth / acceso

- `/login`
- `/register`
- `/activar-cuenta`
- `/recuperar-contrasena`
- `/restablecer-contrasena`

### Portal cliente

- `/portal`
- `/portal/project`
- `/portal/account`
- `/portal/billing`
- `/portal/billing/success`
- `/portal/billing/cancelled`
- `/portal/files`

### Admin

- `/admin/login`
- `/admin`
- `/admin/users`
- `/admin/users/new`
- `/admin/users/[userId]`
- `/admin/catalogo`
- `/admin/demos`
- `/admin/clients`
- `/admin/leads`
- `/admin/messages`
- `/admin/quotes`
- `/admin/payments`
- `/admin/meetings`
- `/admin/files`
- `/admin/faqs`
- `/admin/categories`
- `/admin/services`
- `/admin/seo`
- `/admin/settings`
- `/admin/admins`
- `/admin/audit`

## Autenticación

- La auth real usa `NextAuth` con `Credentials` y tabla `user`.
- Roles activos: `ADMIN` y `CLIENT`.
- El fichero legacy `src/lib/auth/session.ts` ya no forma parte del flujo actual.

## Datos y contenido

- El catálogo público mezcla datos persistidos con demos integradas en código para sectores y showcases especiales.
- El panel admin usa la base de datos para la operativa real.
- Si la base de datos falla, el admin devuelve estado vacío deliberado; ya no maquilla métricas con datos demo.

## Variables de entorno relevantes

- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_TRUST_HOST`
- `NEXT_PUBLIC_SITE_URL` o `SITE_URL`
- `APP_URL`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `MAIL_FROM`
- `MAIL_TO`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `NEXT_PUBLIC_AI_ASSISTANT_ENABLED`
- `CALENDAR_PROVIDER`

## Desarrollo

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

## Verificación

```bash
npm run typecheck
npm run build
```

## Stripe pagos

- El sistema usa `Stripe Checkout` para cobros por fase y mantiene toda la lógica sensible en backend.
- Los pagos quedan asociados a `cliente + proyecto + fase` y registrados en `project_payments`.
- Los eventos entrantes de Stripe se guardan en `stripe_events` para auditoría e idempotencia.
- El panel admin incluye `/admin/payments` para crear cobros, filtrar por cliente/proyecto/estado, revisar histórico del cliente y regenerar enlaces.
- El portal cliente muestra pagos por fase, cronología completa, CTA de `Pagar ahora`, pantallas de éxito/cancelación y trazabilidad visible.

### Arquitectura

- `src/lib/payments/provider.ts`: adaptador oficial de Stripe Checkout y resolución de claves/entorno.
- `src/lib/payments/service.ts`: núcleo de negocio para crear cobros, regenerar sesiones, expirar checkouts previos y sincronizar estados.
- `src/lib/payments/state.ts`: helpers visuales y operativos para distinguir `pendiente`, `vencido`, `pagado`, `cancelado`, etc.
- `src/lib/actions/payments.ts`: acciones server-side del panel admin.
- `src/lib/actions/project-workflow.ts`: checkout iniciado desde portal/flujo de proyecto y confirmación segura.
- `src/app/api/payments/stripe/webhook/route.ts`: validación de firma, deduplicación de eventos y actualización backend.
- `src/components/admin/admin-payments-panel.tsx`: superficie operativa de administración.
- `src/app/portal/billing/page.tsx`: experiencia de pagos del cliente.
- `prisma/schema.prisma`: persistencia de pagos, fases y auditoría Stripe.

### Probar Stripe en local

1. Copia `.env.example` a `.env` y completa `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `APP_URL` y `NEXT_PUBLIC_SITE_URL`.
2. Aplica la nueva estructura de base de datos con `npm run db:push` o la migración correspondiente.
3. Inicia la app con `npm run dev`.
4. Inicia Stripe CLI y reenvía webhooks:

```bash
stripe listen --forward-to localhost:3000/api/payments/stripe/webhook
```

5. Copia el secreto que devuelve Stripe CLI en `STRIPE_WEBHOOK_SECRET`.
6. Genera un pago desde `/admin/payments` y usa una tarjeta de prueba como `4242 4242 4242 4242`.
7. Comprueba en `/portal/billing` que el estado cambia únicamente cuando entra el webhook.

### Webhooks cubiertos

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.async_payment_failed`
- `checkout.session.expired`
- `payment_intent.payment_failed`
- `payment_intent.canceled`

### Activar producción

1. Configura `APP_URL` y `SITE_URL` con la URL pública real.
2. Añade claves live de Stripe en `STRIPE_SECRET_KEY` y `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
3. Crea el endpoint webhook público apuntando a `/api/payments/stripe/webhook`.
4. Guarda el secreto live en `STRIPE_WEBHOOK_SECRET`.
5. Ejecuta migraciones de Prisma antes del despliegue.
6. Publica el endpoint webhook en Stripe con entrega a `/api/payments/stripe/webhook`.
7. Verifica que `APP_URL` coincide con el dominio real porque Stripe Checkout usa esa base para `success_url` y `cancel_url`.

### Futuras mejoras ya preparadas

- Reutilización de `stripeCustomerId` persistido en `client_profiles`.
- Extensión natural a suscripciones o mantenimiento mensual usando `client_subscriptions` y `client_invoices`.
- Auditoría avanzada de reintentos, alertas y conciliación usando `stripe_events`.
- Posibilidad de añadir facturación PDF, reembolsos, billing portal y suscripciones sin rehacer la base actual.

## Seed

- `prisma/seed.ts` hace limpieza destructiva antes de poblar datos.
- Está pensado para local y ahora bloquea ejecución en `production` salvo override explícito.

## Producción

- Los uploads locales en `var/uploads` no son válidos como solución final en despliegues serverless.
- En `production`, la app bloquea por defecto los uploads locales salvo `ALLOW_LOCAL_UPLOADS_IN_PRODUCTION=true`.
- Para producción real, sustituye storage por `S3`, `R2` o `Supabase Storage`.
- El asistente IA solo debería exponerse si `NEXT_PUBLIC_AI_ASSISTANT_ENABLED=true`.
