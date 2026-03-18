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

## Seed

- `prisma/seed.ts` hace limpieza destructiva antes de poblar datos.
- Está pensado para local y ahora bloquea ejecución en `production` salvo override explícito.

## Producción

- Los uploads locales en `var/uploads` no son válidos como solución final en despliegues serverless.
- En `production`, la app bloquea por defecto los uploads locales salvo `ALLOW_LOCAL_UPLOADS_IN_PRODUCTION=true`.
- Para producción real, sustituye storage por `S3`, `R2` o `Supabase Storage`.
- El asistente IA solo debería exponerse si `NEXT_PUBLIC_AI_ASSISTANT_ENABLED=true`.
