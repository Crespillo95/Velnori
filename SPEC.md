# SPEC.md

## Nombre del proyecto
**Studio Web Catalog** — plataforma premium para vender servicios de diseño y desarrollo web.

## Resumen ejecutivo
El producto es una plataforma full-stack orientada a captación de clientes para servicios web premium. Debe funcionar como catálogo comercial, escaparate visual, embudo de contacto y sistema operativo básico del estudio para gestionar contenido, leads, reuniones y solicitudes.

No es una simple landing. Es un producto web completo con:
- presencia visual premium
- sistema de catálogo estructurado
- panel admin real
- gestión de leads
- integración de calendario
- formularios avanzados
- subida de archivos pequeños
- base de datos escalable

---

## 1. Metas del producto

### Metas principales
1. Vender servicios de diseño/desarrollo web premium.
2. Diferenciarse claramente de webs genéricas tipo WordPress.
3. Facilitar la conversión mediante contacto, briefing y reserva de reunión.
4. Permitir administración integral desde un backoffice propio.
5. Mantener una calidad visual excelente en todas las páginas.

### No metas
- marketplace multi-vendor
- sistema complejo de facturación
- CRM empresarial completo
- constructor visual drag-and-drop para clientes finales

---

## 2. Perfil de usuario

### Usuario público / posible cliente
Busca una web profesional, con diseño de alto nivel, y quiere entender:
- qué tipos de proyectos se ofrecen
- cuánto cuesta aproximadamente
- cuál es el proceso
- ejemplos de trabajos
- cómo contactar o agendar una reunión

### Administrador
Es el dueño del estudio o un miembro interno que necesita:
- editar contenido
- publicar o retirar servicios
- responder leads
- gestionar reuniones
- revisar solicitudes con adjuntos
- mantener la web actualizada sin tocar código constantemente

---

## 3. Propuesta de valor

La web debe transmitir que este estudio ofrece:
- webs con dirección de arte superior
- desarrollo moderno y escalable
- experiencia premium de principio a fin
- trato más cercano y personalizado que una gran agencia
- mucho más nivel que una plantilla o WordPress básico

---

## 4. Stack y restricciones técnicas

### Stack preferente
- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Node-compatible deployment

### Librerías recomendadas
- Framer Motion
- GSAP (solo para bloques premium concretos)
- Zod
- React Hook Form
- date-fns
- lucide-react

### Servicios externos recomendados
- Resend / SendGrid / Nodemailer para correo
- Google Calendar API o Microsoft 365 Calendar
- S3 / R2 / Supabase Storage para ficheros pequeños

### Restricciones
- no WordPress
- no page builders
- no Bootstrap look
- no panel admin genérico sin personalización

---

## 5. Arquitectura funcional

### 5.1 Módulos públicos
1. Home
2. Servicios
3. Catálogo de soluciones web
4. Detalle de servicio
5. Portfolio
6. Detalle de proyecto
7. Proceso
8. Precios orientativos
9. Sobre el estudio
10. Contacto
11. Reserva de reunión
12. Solicitud de presupuesto
13. FAQ
14. Páginas legales

### 5.2 Módulos privados
1. Login admin
2. Dashboard
3. CRUD de servicios
4. CRUD de categorías
5. CRUD de portfolio
6. CRUD de testimonios
7. CRUD de FAQs
8. Gestión de leads
9. Gestión de contacto
10. Gestión de presupuestos
11. Gestión de reuniones
12. Gestión de disponibilidad
13. Gestión de uploads
14. Ajustes del sitio
15. SEO por página
16. Gestión de administradores
17. Auditoría

---

## 6. Flujos de usuario clave

### Flujo A — descubrimiento
Home → Servicios/Catálogo → Portfolio → CTA → Contacto/Reserva

### Flujo B — lead con briefing
Home/Servicio → Solicitud de presupuesto → subida de archivos → envío → registro en BD + email al admin

### Flujo C — reserva de reunión
Reserva → elegir slot disponible → completar formulario → confirmar → guardar en BD → sincronizar con calendario

### Flujo D — contacto rápido
Footer/Header/Contacto → formulario → email + persistencia en BD

---

## 7. Flujos de admin clave

### Flujo A — gestionar catálogo
Login → dashboard → servicios → crear/editar/publicar → ver reflejo en frontend

### Flujo B — gestionar leads
Dashboard → leads/mensajes → abrir detalle → revisar adjuntos → marcar estado

### Flujo C — gestionar agenda
Dashboard → reuniones/disponibilidad → modificar reglas → revisar reservas → reprogramar/cancelar

### Flujo D — mantenimiento editorial
Dashboard → páginas/SEO/ajustes → actualizar copy, teléfonos, CTAs, metadata, etc.

---

## 8. Diseño UX/UI

### Principios visuales
- lujo digital sobrio
- editorial moderno
- tecnología premium
- claridad comercial
- alto contraste visual entre bloques
- mucho cuidado en spacing y tipografía

### Componentes visuales recomendados
- hero narrativo con media fuerte
- grids editoriales
- marcos visuales generosos
- tipografía display para titulares y sans refinada para cuerpo
- motion sutil en reveals, hovers y transiciones
- CTAs muy bien jerarquizados

### Regla de consistencia
Todas las páginas deben tener el mismo nivel de diseño. Las páginas secundarias y el panel admin no pueden verse “de segunda”.

---

## 9. Requisitos visuales por página

### Home
Debe vender el posicionamiento del estudio con gran impacto inicial.

### Servicios / Catálogo
Debe presentar oferta, beneficios y tipos de proyecto de forma aspiracional y clara.

### Portfolio
Debe ser visual, curado y muy convincente.

### Contacto / Reserva / Presupuesto
Debe tener formularios premium, buena UX y excelente feedback visual.

### Panel admin
Debe ser sobrio, limpio, profesional y agradable, no un CRUD feo.

---

## 10. Requisitos de contenido administrable

El admin debe poder editar como mínimo:
- hero principal
- textos de home
- servicios y categorías
- proyectos de portfolio
- testimonios
- FAQs
- teléfonos
- emails de contacto
- enlaces sociales
- SEO por página
- disponibilidad de reuniones
- copy de CTAs
- textos de contacto y presupuesto

---

## 11. Modelo de datos esperado

### Entidades mínimas
- AdminUser
- Role
- PublicPage
- SiteSection
- ServiceCategory
- Service
- PortfolioProject
- Testimonial
- FAQ
- Lead
- ContactMessage
- QuoteRequest
- MeetingBooking
- AvailabilityRule
- UploadedFile
- SiteSetting
- SEOEntry
- AuditLog

### Consideraciones
- slugs
- status draft/published
- createdAt/updatedAt
- orden de visualización
- relaciones claras
- notas internas para admin cuando convenga
- tracking básico de origen del lead si es viable

---

## 12. Requisitos de reuniones

- slots calculados desde disponibilidad
- integración con calendario real del admin
- evitar doble reserva
- duración configurable
- buffer antes/después opcional
- timezone explícita
- confirmación persistida

---

## 13. Requisitos de formularios y uploads

- validación cliente/servidor
- límites de tamaño
- tipos permitidos configurables
- persistencia de metadata de archivos
- asociación de archivos a contacto o presupuesto
- feedback claro de éxito/error

---

## 14. SEO, accesibilidad y performance

### SEO
- metadata por página
- títulos y descripciones configurables
- slugs limpios
- estructura semántica correcta

### Accesibilidad
- labels correctos
- contraste suficiente
- focus visible
- navegación de teclado razonable

### Performance
- imágenes optimizadas
- animación con criterio
- evitar JS excesivo
- lazy loading cuando aplique

---

## 15. Seguridad básica

- auth robusta para admin
- validación backend
- control de acceso por rol
- sanitización razonable
- rate limiting en formularios si procede
- protección contra abuso de uploads

---

## 16. Entregables obligatorios

1. Arquitectura técnica
2. Árbol de carpetas
3. Diseño de BD
4. schema.prisma
5. Migración inicial
6. Seed
7. Frontend público completo
8. Backend completo
9. Panel admin funcional
10. Sistema de reservas
11. Sistema de email
12. Uploads
13. .env.example
14. README
15. Datos demo premium

---

## 17. Criterios de aceptación

El resultado se considera aceptable solo si:
- la experiencia es visualmente premium en todo el sitio
- existe consistencia real entre páginas
- el catálogo se puede administrar
- las reuniones funcionan
- los formularios funcionan
- la base de datos está bien modelada
- el admin puede operar el negocio sin tocar código en lo básico
- el proyecto se puede instalar y correr de forma razonable

---

## 18. Prioridad de implementación

### Prioridad 1
- arquitectura base
- diseño del sistema
- base de datos
- auth admin
- páginas públicas esenciales

### Prioridad 2
- panel admin CRUD
- formularios
- reuniones
- uploads

### Prioridad 3
- refinamiento visual
- animaciones avanzadas
- mejoras SEO
- auditoría y pulido de UX
