# Monograma Studio

Plataforma premium para vender servicios de creación de páginas web con frontend público, backoffice admin, catálogo, portfolio, formularios, agenda y modelo de datos profesional.

## Arquitectura

- Frontend y backend unificados en `Next.js 15` con `App Router`.
- Tipado estricto con `TypeScript`, sistema visual en `Tailwind CSS` y componentes reutilizables.
- Persistencia con `Prisma + PostgreSQL`.
- Auth admin con sesión firmada por cookie y roles `ADMIN` / `EDITOR`.
- Server Actions para contacto, presupuestos, reuniones y operaciones principales del panel.
- Abstracciones preparadas para email (`Resend`), calendario (`demo` o proveedor real) y uploads pequeños.

## Páginas públicas

- `/`
- `/services`
- `/services/[slug]`
- `/catalog`
- `/portfolio`
- `/portfolio/[slug]`
- `/process`
- `/pricing`
- `/about`
- `/contact`
- `/book`
- `/quote`
- `/faq`
- `/legal/privacy`
- `/legal/legal-notice`
- `/legal/cookies`

## Panel admin

- `/admin/login`
- `/admin`
- `/admin/services`
- `/admin/categories`
- `/admin/portfolio`
- `/admin/testimonials`
- `/admin/faqs`
- `/admin/leads`
- `/admin/messages`
- `/admin/quotes`
- `/admin/meetings`
- `/admin/files`
- `/admin/seo`
- `/admin/settings`
- `/admin/admins`
- `/admin/audit`

## Entidades principales

- `AdminUser`
- `Role`
- `PublicPage`
- `SiteSection`
- `ServiceCategory`
- `Service`
- `PortfolioProject`
- `Testimonial`
- `FAQ`
- `Lead`
- `ContactMessage`
- `QuoteRequest`
- `MeetingBooking`
- `AvailabilityRule`
- `UploadedFile`
- `SiteSetting`
- `SEOEntry`
- `AuditLog`

## Modelo de datos

- `Lead` actúa como nodo central para contacto, presupuestos, reuniones y uploads.
- `ServiceCategory -> Service` organiza el catálogo comercial administrable.
- `PortfolioProject` y `Testimonial` sostienen prueba social y casos públicos.
- `PublicPage`, `SiteSection` y `SEOEntry` preparan el sistema editorial y SEO.
- `AuditLog` registra acciones clave del backoffice y captación.

## Estructura de carpetas

```text
.
├── prisma
│   ├── migrations
│   ├── schema.prisma
│   └── seed.ts
├── src
│   ├── app
│   │   ├── (marketing)
│   │   ├── (admin)
│   │   ├── admin/login
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components
│   │   ├── admin
│   │   ├── marketing
│   │   └── ui
│   └── lib
│       ├── actions
│       ├── auth
│       ├── calendar
│       ├── constants
│       ├── data
│       ├── email
│       ├── storage
│       ├── validation
│       └── prisma.ts
├── .env.example
└── package.json
```

## Flujos principales

### Usuario público

1. Descubre la propuesta desde la home.
2. Recorre servicios, catálogo y portfolio.
3. Contacta, solicita presupuesto o reserva reunión.
4. El sistema valida, persiste en BD, registra auditoría y notifica por email.

### Administrador

1. Accede al panel desde `/admin/login`.
2. Gestiona catálogo, portfolio, FAQs, ajustes, SEO y admins.
3. Revisa leads, mensajes, presupuestos, reuniones y archivos.
4. Actualiza disponibilidad y estados de reuniones.

## Instalación

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Si prefieres migraciones:

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

## Despliegue en Vercel

- Según Prisma, la configuración recomendada ya no debe ir en `package.json#prisma`, sino en `prisma.config.ts`.
- Prisma también recomienda generar el cliente en `postinstall`, por eso el proyecto ya incluye esa fase para builds en Vercel.
- Para producción en Vercel necesitas una base PostgreSQL remota y definir `DATABASE_URL` en el panel del proyecto o con `vercel env add DATABASE_URL`.
- Si usas PostgreSQL en Vercel, Prisma recomienda Prisma Postgres o cualquier Postgres remoto accesible desde Vercel.
- El almacenamiento local no es persistente en Vercel; la abstracción de uploads debe apuntar a S3, R2 o Supabase Storage cuando quieras producción real.

Referencias oficiales:
- [Prisma + Vercel deployment](https://docs.prisma.io/docs/orm/prisma-client/deployment/edge/deploy-to-vercel)
- [Prisma Postgres via Vercel Marketplace](https://docs.prisma.io/docs/guides/postgres/vercel)
- [Guía Vercel Next.js + Prisma + Postgres](https://vercel.com/guides/nextjs-prisma-postgres)

## Credenciales demo

- Admin: `admin@monogramastudio.com`
- Password: `Monograma2026!`
- Editor: `editor@monogramastudio.com`
- Password: `Monograma2026!`

## Integraciones externas

- Email: configurado mediante `RESEND_API_KEY`. Si no existe, la app deja el envío en modo informativo.
- Calendario: `CALENDAR_PROVIDER=demo` devuelve evento y URL de reunión simulados. La abstracción `src/lib/calendar/index.ts` queda preparada para Google Calendar o Microsoft 365.
- Uploads: `src/lib/storage/index.ts` valida tamaño y persiste metadata. Puedes sustituir la implementación por S3, R2 o Supabase Storage.

## Notas

- El proyecto incluye fallback de contenido demo para que la interfaz siga renderizando aunque la base de datos aún no esté poblada.
- El panel prioriza operaciones reales de alta frecuencia: creación de catálogo, portfolio, FAQs, reglas de disponibilidad, ajustes, SEO y admins.
- Si `DATABASE_URL` falla o la base no está accesible, la parte pública cae automáticamente a contenido demo sin romper el render. Formularios, reservas y admin quedan desactivados de forma controlada.
