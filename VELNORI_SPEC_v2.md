# VELNORI-WEB — SPEC v2

## 0. Project identity
**Project name:** Velnori-Web  
**Product type:** premium commercial website + interactive catalog + isolated demo system + admin backoffice  
**Primary function:** sell professional, fast, high-quality websites for real businesses through a high-end, interactive, visually memorable experience.

---

## 1. Executive summary
Velnori-Web is not a generic agency landing page, a portfolio-only website, or a static brochure site. It is a full product website designed to:
- present the company as a premium web design and development partner,
- showcase a catalog of website types by business sector,
- let potential clients explore isolated demo websites,
- convert traffic into leads through contact, briefing, and meeting booking,
- give the studio an admin system to manage content, sectors, demos, leads, meetings, settings, and SEO.

The site must feel:
- premium,
- modern,
- technically credible,
- interactive,
- commercially clear,
- strongly adapted to desktop, tablet, and mobile.

It must not feel like:
- a WordPress-style agency site,
- a static corporate template,
- a personal portfolio,
- an abstract experimental demo,
- a mobile layout stretched into desktop,
- a beautiful site that still fails to explain the actual offer.

---

## 2. Product goals

### 2.1 Main goals
1. Sell professional web design and development services.
2. Position Velnori-Web as a premium alternative to generic template-based or low-end WordPress solutions.
3. Show clear, visually strong examples through a catalog by business sector.
4. Let users explore isolated demo websites in a convincing way.
5. Convert visitors into leads via contact forms, quote requests, and meeting booking.
6. Provide a usable internal admin system to manage the public site without touching code for routine operations.
7. Deliver a premium, interactive, motion-led experience without sacrificing clarity or usability.

### 2.2 Non-goals
- multi-vendor marketplace,
- full enterprise CRM,
- billing/invoicing suite,
- drag-and-drop site builder for end customers,
- fake social proof,
- portfolio-centered positioning as the primary sales angle.

---

## 3. Brand and positioning

### 3.1 Brand name
**Velnori-Web**

### 3.2 Brand promise
Velnori-Web creates professional, fast, high-quality websites for businesses across multiple sectors.

### 3.3 Core positioning statements
The site must quickly communicate:
- we build professional websites for real businesses,
- our work is premium in both design and execution,
- our process is clear and serious,
- we can adapt solutions by sector and visual style,
- the user can explore examples through a curated interactive catalog.

### 3.4 Brand tone
The tone must be:
- premium,
- sharp,
- modern,
- direct,
- credible,
- visually refined,
- commercially clear.

The tone must not be:
- vague,
- overly conceptual,
- startup-cute,
- overly warm if it conflicts with the brand system,
- faux-corporate,
- artistic without business clarity.

---

## 4. Users

### 4.1 Public user / potential client
A public user is typically:
- a business owner,
- a local service provider,
- a clinic,
- a restaurant,
- a law firm,
- an interior designer,
- a personal brand,
- a company needing a premium website.

This user wants to understand:
- what Velnori-Web does,
- whether the company works with their business type,
- what kind of websites are available,
- whether they can adapt an existing demo,
- how the process works,
- how to request a proposal or book a meeting.

### 4.2 Administrator
The administrator is the studio owner or internal staff who needs to:
- manage content,
- manage sectors and catalog models,
- manage demo pages,
- manage leads and quote requests,
- manage uploaded files,
- manage bookings and availability,
- update CTAs, FAQs, phone, and SEO,
- keep the site aligned with the brand and offer.

---

## 5. Core product proposition
The website must communicate that Velnori-Web offers:
- premium website design,
- high-quality implementation,
- modern front-end and scalable architecture,
- much more design and technical level than a basic template,
- sector-oriented examples,
- a clear and professional process.

It must feel like the official website of a serious digital company, not a freelance portfolio or a generic agency landing page.

---

## 6. Creative and interactive direction

### 6.1 Core experience goals
The site must feel:
- premium,
- cinematic,
- exploratory,
- interactive,
- modern,
- polished,
- high-end,
- commercially focused.

It must not feel:
- static,
- flat,
- template-like,
- safe-but-boring,
- interactive for the sake of it,
- confusing.

### 6.2 Interaction principles
Every major page should contain meaningful interaction design such as:
- scroll-triggered reveals,
- staggered entrances,
- refined hover states,
- section transitions,
- motion-led pacing,
- cursor-reactive details where appropriate,
- sticky or guided sections in key areas,
- visible yet controlled interaction feedback.

### 6.3 User exploration
The user must feel invited to explore:
- sectors as a curated showroom,
- different website models within each sector,
- isolated demo websites,
- technical and commercial strengths through visual storytelling,
- the process through guided interactions rather than static lists.

### 6.4 Motion system
The public site should be built around reusable motion primitives, such as:
- `Reveal`,
- `RevealStagger`,
- `RevealText`,
- `RevealImage`,
- `HoverLift`,
- `SectionTransition`,
- `StickyStep`,
- `SoftParallax`,
- `InteractivePanelSwap`.

Motion must be:
- smooth,
- premium,
- subtle but visible,
- coherent,
- performant,
- adapted per breakpoint,
- respectful of reduced motion preferences.

Motion must never be:
- childish,
- noisy,
- gimmicky,
- janky,
- layout-breaking.

### 6.5 Creative constraints
Creativity must not reduce clarity.  
Interactivity must not reduce usability.  
Motion must not harm performance.  
Desktop layouts must feel intentionally composed.  
Mobile layouts must be simplified and elegant, not broken reductions of desktop.

---

## 7. Visual identity alignment

### 7.1 Logo source of truth
The official Velnori logo lives in the project `/public` folder and must be treated as the source of truth for brand alignment.

### 7.2 Visual direction from the logo
The interface should align to a brand system that feels:
- dark premium tech,
- refined and angular,
- cold but elegant,
- high-end digital product,
- professional and corporate without being dull.

### 7.3 Color direction
Recommended palette direction:
- deep navy / midnight blue base,
- graphite-dark surfaces,
- white / off-white / silver text,
- controlled teal / cyan accents,
- subtle cold gradients,
- minimal warm tones only when justified.

Avoid:
- beige-heavy systems that clash with the logo,
- overly warm palettes,
- cheap startup gradients,
- random colorful accents.

### 7.4 Visual system requirements
The entire UI system must align with the brand logo through:
- color usage,
- buttons,
- CTAs,
- cards,
- overlays,
- separators,
- iconography,
- header,
- footer,
- motion tone,
- typography feel.

---

## 8. Technical stack and constraints

### 8.1 Preferred stack
- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Node-compatible deployment

### 8.2 Recommended libraries
- Framer Motion
- GSAP (only where it brings real value)
- Zod
- React Hook Form
- date-fns
- lucide-react

### 8.3 Recommended external services
- Resend / SendGrid / Nodemailer for email,
- Google Calendar API or Microsoft 365 Calendar,
- S3 / R2 / Supabase Storage for small uploads.

### 8.4 Restrictions
- no WordPress,
- no page builders,
- no generic dashboard templates,
- no Bootstrap-looking UI,
- no placeholder-only implementations for core features.

---

## 9. Functional architecture

### 9.1 Public modules
1. Home
2. Services
3. Catalog overview
4. Catalog sector page
5. Isolated demo page
6. Process
7. FAQ
8. Contact
9. Quote request
10. Meeting booking
11. Legal pages
12. Optional studio/about page if it supports positioning

### 9.2 Modules removed or deprioritized from the old scope
The following should not be primary public modules anymore:
- portfolio as a core pillar,
- visible price pages or price ranges,
- testimonial/social proof sections,
- internal-looking labels such as “brand & commerce” if they do not help users.

### 9.3 Private/admin modules
1. Admin login
2. Dashboard
3. CRUD for service categories
4. CRUD for services
5. CRUD for catalog sectors
6. CRUD for catalog models
7. CRUD for isolated demo entries
8. CRUD for FAQs
9. Lead management
10. Contact message management
11. Quote request management
12. Booking management
13. Availability management
14. Upload management
15. Site settings
16. SEO management
17. Admin user management
18. Audit log

---

## 10. Main public flows

### 10.1 Discovery flow
Home → Catalog / Services → Sector page → Demo → Contact / Quote / Booking

### 10.2 Quote flow
Home / Service / Catalog / Demo → Quote request → optional file upload → persisted in DB → email to admin

### 10.3 Booking flow
Header / CTA / Contact / Booking page → choose available slot → complete form → persist booking → sync calendar → confirmation

### 10.4 Fast contact flow
Header / Footer / Contact page → form submission → DB + email notification

---

## 11. Main admin flows

### 11.1 Catalog management
Login → dashboard → sectors / models / demos → create-edit-publish-order → review frontend impact

### 11.2 Lead management
Dashboard → leads / messages / quotes → open detail → review data and attachments → update state

### 11.3 Booking management
Dashboard → bookings / availability → update schedule rules → review appointments → reschedule or cancel

### 11.4 Site maintenance
Dashboard → settings / page content / SEO / FAQ / contact data → update public-facing information

---

## 12. Public content structure

### 12.1 Home
The home page must immediately communicate:
- what Velnori-Web does,
- for whom it works,
- why the result is premium,
- how the catalog helps clients explore options,
- how to take the next step.

Suggested structure:
- hero,
- proposition/value block,
- strong entry point to the catalog,
- services/types of web solution,
- technical credibility block,
- process,
- FAQ,
- CTA,
- footer.

### 12.2 Catalog overview
This is the central showroom page. It must:
- show sectors,
- feel curated,
- feel commercial,
- allow discovery,
- avoid dead empty desktop spaces,
- avoid cards that are pretty but unreadable,
- avoid over-weighted metrics blocks with little value.

### 12.3 Sector page
Each sector page should feel like a curated niche showroom. It should contain:
- sector-specific hero,
- short commercial framing,
- model grid,
- explanatory layer on why this style or approach works for that sector,
- CTA into isolated demos or proposal.

### 12.4 Isolated demos
Each demo must feel like a real sample website. Rules:
- no full site chrome from the main marketing site,
- minimal navigation,
- back-to-catalog or back-to-sector action,
- optional discreet CTA,
- stronger sense of immersion,
- stronger variation between sectors and layout archetypes.

---

## 13. Content clarity rules
The site must remove or reduce any element that:
- looks like filler copy,
- sounds good but says little,
- is visually ambiguous,
- creates confusion about the offer,
- weakens the commercial reading of the page.

Examples of unwanted content patterns:
- decorative numbers with little commercial meaning,
- labels that look internal,
- pseudo-brand categories that users do not understand,
- fake social proof,
- overly abstract “portfolio” framing if the catalog already does the job better.

---

## 14. Layout rules and responsive acceptance

### 14.1 Global layout rule
No major desktop section may look like:
- half empty screen,
- half text,
- oversized container with weak supporting content,
- mobile layout stretched horizontally.

### 14.2 Desktop composition rule
For desktop widths (at least 1280px, 1440px, 1728px, 1920px when relevant):
- every major section must use the available width intentionally,
- left and right masses must feel balanced,
- empty space must be earned and compositionally justified,
- if a section uses one dominant column, the secondary area must still carry visual function.

### 14.3 Mobile composition rule
For small screens (320–430px):
- layouts must be simplified,
- text must never clip horizontally,
- cards must be rethought for mobile,
- CTA density must be reduced where necessary,
- the site must feel designed for mobile, not merely collapsed.

### 14.4 Footer rule
All footers must be properly adapted to desktop. No footer may feel almost empty on large screens.

### 14.5 Header rule
The header must:
- show the logo clearly,
- give enough presence to the brand,
- remain legible and balanced,
- avoid a tiny logo inside an oversized shell,
- work well on desktop and tablet,
- simplify cleanly for mobile.

---

## 15. Page-specific visual requirements

### 15.1 Hero blocks
Hero blocks must be:
- strong,
- informative,
- visually complete,
- adapted for desktop and mobile separately.

A hero cannot remain text-heavy on the left with a dead right side.

### 15.2 Catalog and category cards
All overlay text systems must be readable.  
No dark or black text should remain unreadable on image overlays.  
Cards need clear safe text zones, responsive variants, and meaningful CTAs.

### 15.3 Technical credibility blocks
Technical credibility sections must communicate:
- speed,
- quality,
- professionalism,
- maintainability,
- serious execution.

They must not overflow text or leave large lower-right dead zones.

### 15.4 Process block
The process must be visually alive and guided, not a boring static list.

### 15.5 FAQ block
The FAQ should be short, useful, interactive, and premium. It must answer real objections.

---

## 16. Admin-editable content
The admin must be able to update, at minimum:
- hero content,
- home copy,
- services,
- sectors,
- models,
- demos,
- FAQs,
- contact phone and email,
- CTA labels,
- site settings,
- SEO metadata,
- booking availability,
- support/legal text,
- sector ordering and publication.

Phone number default to reflect current brand content:  
**+34 600000000**

---

## 17. Data model expectations

### 17.1 Core entities
- AdminUser
- Role
- PublicPage
- SiteSection
- ServiceCategory
- Service
- CatalogSector
- CatalogModel
- DemoPage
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

### 17.2 Data model considerations
- slugs,
- draft/published states,
- ordering,
- createdAt / updatedAt,
- explicit relations,
- admin notes where useful,
- optional lead source tracking,
- enough structure to support interactive catalog organization.

---

## 18. Meetings and availability requirements
- slots based on admin availability rules,
- configurable duration,
- optional buffers,
- timezone visibility,
- double-booking prevention,
- persistent confirmation,
- integration-ready abstraction for real calendar sync.

---

## 19. Forms and upload requirements
- client and server validation,
- clear success/error/loading states,
- file type and size limits,
- persisted metadata,
- association with quote or contact requests,
- admin visibility.

---

## 20. SEO, accessibility, performance

### SEO
- metadata per page,
- clean slugs,
- semantic structure,
- editable titles and descriptions,
- no accidental thin pages.

### Accessibility
- visible focus states,
- labels,
- keyboard support where applicable,
- contrast compliance,
- motion fallback where possible.

### Performance
- optimized images,
- restrained JS usage,
- motion with discipline,
- lazy loading where useful,
- no creative choices that heavily degrade runtime performance.

---

## 21. Security basics
- robust admin auth,
- role-based access control,
- backend validation,
- reasonable sanitization,
- upload protection,
- rate limiting for public forms where appropriate,
- no exposed secrets.

---

## 22. Required deliverables
1. Technical architecture
2. Folder tree
3. Data model design
4. `schema.prisma`
5. Initial migration
6. Seed data
7. Full public frontend
8. Functional backend
9. Functional admin panel
10. Booking system
11. Email flow
12. Upload system
13. `.env.example`
14. README
15. Premium demo data
16. Motion system primitives
17. Catalog sector/model/demo content structure
18. Brand-aligned design tokens

---

## 23. Acceptance criteria
The result is acceptable only if:
- the site feels premium across all major pages,
- the website is clearly aligned with the Velnori brand and logo,
- the desktop experience is compositionally complete,
- the mobile experience is intentionally simplified and clean,
- the catalog is understandable and explorable,
- isolated demos feel immersive,
- forms work,
- booking works,
- the admin can manage the business-critical content,
- the codebase is reasonably maintainable,
- there are no major sections that feel empty, stretched, or unresolved.

---

## 24. Implementation priorities

### Priority 1
- architecture base,
- brand-aligned design system,
- home,
- header/footer,
- catalog architecture,
- sector/model/demo data model,
- desktop layout corrections,
- admin auth foundation.

### Priority 2
- admin CRUD,
- forms,
- bookings,
- uploads,
- FAQ,
- technical credibility block,
- process walkthrough.

### Priority 3
- advanced motion,
- additional polishing,
- SEO refinements,
- accessibility polish,
- final responsive pass.

---

## 25. Critical final rule
If any public page or major section still looks in desktop like:
- a large container with too much dead space,
- a strong text column and an unresolved empty side,
- a mobile layout enlarged to desktop,
- a visually weak footer,
- a readable-looking card that still fails under real content,

then the project is not finished.
