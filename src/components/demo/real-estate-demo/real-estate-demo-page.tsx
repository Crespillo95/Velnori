"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  Compass,
  HeartHandshake,
  Home,
  MapPinned,
  PhoneCall,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import { CallRequestForm } from "@/components/marketing/call-request-form";
import { ContactForm } from "@/components/marketing/contact-form";
import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { RealEstateDemoDefinition } from "@/lib/demo/real-estate-demo";
import { pickLocalized } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";

type RealEstateDemoPageProps = {
  demo: RealEstateDemoDefinition;
};

const pageStyle = {
  ["--estate-shell" as string]: "#efe7dc",
  ["--estate-panel" as string]: "rgba(255,255,255,0.8)",
  ["--estate-panel-strong" as string]: "#102336",
  ["--estate-ink" as string]: "#15110d",
  ["--estate-muted" as string]: "rgba(37,29,23,0.68)",
  ["--estate-line" as string]: "rgba(21,17,13,0.08)",
  ["--estate-accent" as string]: "#7a624d",
  ["--estate-accent-soft" as string]: "rgba(122,98,77,0.12)",
  ["--estate-mint" as string]: "#6f8c84"
} satisfies CSSProperties;

const panelClass =
  "rounded-[30px] border border-[color:var(--estate-line)] bg-[color:var(--estate-panel)] shadow-[0_26px_90px_rgba(18,17,16,0.08)] backdrop-blur-2xl";

function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "default"
}: {
  eyebrow: string;
  title: string;
  body: string;
  align?: "left" | "center";
  tone?: "default" | "light";
}) {
  const isLight = tone === "light";

  return (
    <div className={cn("space-y-4", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}>
      <Reveal>
        <Badge
          className={
            isLight
              ? "border-white/14 bg-white/[0.08] text-[#9fe4ee]"
              : "border-black/10 bg-white/72 text-[#5f4b3a]"
          }
        >
          {eyebrow}
        </Badge>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.055em]",
          isLight ? "text-white" : "text-[color:var(--estate-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[11ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal
        as="p"
        className={cn(
          "text-base leading-8 sm:text-lg",
          isLight ? "text-white/72" : "text-[color:var(--estate-muted)]"
        )}
      >
        {body}
      </Reveal>
    </div>
  );
}

function MetricCard({
  value,
  label,
  detail
}: {
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <Card className="h-full border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--estate-muted)]">{label}</p>
      <p className="mt-3 font-display text-[2.3rem] leading-[0.9] tracking-[-0.05em]">{value}</p>
      <p className="mt-3 text-sm leading-7 text-[color:var(--estate-muted)]">{detail}</p>
    </Card>
  );
}

function PropertyCard({
  item
}: {
  item: {
    badge: string;
    title: string;
    area: string;
    price: string;
    detail: string;
    image: string;
    specs: string[];
  };
}) {
  return (
    <motion.article transition={{ duration: 0.28 }} whileHover={{ y: -6 }}>
      <Card className="h-full overflow-hidden border-black/8 bg-white/74 p-0 text-[color:var(--estate-ink)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            alt={item.title}
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
            src={item.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,35,54,0.04),rgba(16,35,54,0.48))]" />
          <div className="absolute left-4 top-4">
            <Badge className="border-white/18 bg-black/30 text-white">{item.badge}</Badge>
          </div>
        </div>
        <div className="space-y-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-[1.8rem] leading-[0.95] tracking-[-0.04em]">{item.title}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-[color:var(--estate-muted)]">{item.area}</p>
            </div>
            <p className="shrink-0 text-base font-medium text-[#102336]">{item.price}</p>
          </div>
          <p className="text-sm leading-7 text-[color:var(--estate-muted)]">{item.detail}</p>
          <div className="flex flex-wrap gap-2">
            {item.specs.map((spec) => (
              <span
                className="inline-flex rounded-full border border-black/8 bg-black/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#425160]"
                key={spec}
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </motion.article>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  body,
  bullets
}: {
  icon: typeof Home;
  title: string;
  body: string;
  bullets: string[];
}) {
  return (
    <Card className="h-full border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-black/8 bg-[color:var(--estate-accent-soft)] text-[color:var(--estate-accent)]">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-[1.4rem] leading-tight">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-[color:var(--estate-muted)]">{body}</p>
      <ul className="mt-5 grid gap-3">
        {bullets.map((bullet) => (
          <li className="flex items-start gap-3 text-sm leading-7 text-[color:var(--estate-muted)]" key={bullet}>
            <Check className="mt-1 h-4 w-4 shrink-0 text-[color:var(--estate-mint)]" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function AreaCard({
  item
}: {
  item: {
    title: string;
    body: string;
    stat: string;
    image: string;
  };
}) {
  return (
    <Card className="h-full overflow-hidden border-black/8 bg-white/72 p-0 text-[color:var(--estate-ink)]">
      <div className="relative aspect-[4/3]">
        <Image
          alt={item.title}
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
          src={item.image}
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[1.4rem] leading-tight">{item.title}</h3>
          <span className="rounded-full border border-black/8 bg-black/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#425160]">
            {item.stat}
          </span>
        </div>
        <p className="text-sm leading-7 text-[color:var(--estate-muted)]">{item.body}</p>
      </div>
    </Card>
  );
}

function TestimonialCard({
  quote,
  author,
  role
}: {
  quote: string;
  author: string;
  role: string;
}) {
  return (
    <Card className="h-full border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
      <p className="text-lg leading-8 text-[color:var(--estate-ink)]">“{quote}”</p>
      <div className="mt-6 border-t border-black/8 pt-4">
        <p className="text-sm font-medium">{author}</p>
        <p className="mt-1 text-sm text-[color:var(--estate-muted)]">{role}</p>
      </div>
    </Card>
  );
}

function AgentCard({
  item
}: {
  item: {
    name: string;
    role: string;
    body: string;
    image: string;
  };
}) {
  return (
    <Card className="h-full overflow-hidden border-black/8 bg-white/72 p-0 text-[color:var(--estate-ink)]">
      <div className="relative aspect-[4/5]">
        <Image
          alt={item.name}
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw"
          src={item.image}
        />
      </div>
      <div className="space-y-3 p-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--estate-muted)]">{item.role}</p>
        <h3 className="text-[1.5rem] leading-tight">{item.name}</h3>
        <p className="text-sm leading-7 text-[color:var(--estate-muted)]">{item.body}</p>
      </div>
    </Card>
  );
}

export function RealEstateDemoPage({ demo }: RealEstateDemoPageProps) {
  const { locale } = useLocale();
  const copy = pickLocalized(locale, {
    en: {
      areas: {
        body:
          "The strongest real estate sites do not only show properties. They explain what changes from one area to another and why a buyer, seller, or investor should trust your local read.",
        eyebrow: "Local market positioning",
        items: [
          {
            body: "Family demand, renovated homes, and strong absorption keep this area ideal for premium primary residences.",
            stat: "High demand",
            title: "Salamanca"
          },
          {
            body: "Investor appetite, flexible stock, and digital-buyer demand make Chamberi especially effective for refined buy-to-let positioning.",
            stat: "Investor-ready",
            title: "Chamberi"
          },
          {
            body: "Premium homes, quiet streets, and private-client demand keep this zone strong for discreet search and seller advisory.",
            stat: "Private market",
            title: "El Viso"
          }
        ],
        title: "We position the agency through the areas where it genuinely knows the market."
      },
      enquiry: {
        body:
          "This block splits the conversion path between information requests and viewing coordination, reducing friction for users who are not all at the same decision stage.",
        eyebrow: "Lead capture built for intent",
        expectation: "Manual follow-up by email with the most useful next step depending on the property, area, and urgency.",
        info: {
          expectation: "Reply with available properties, fit, or the best next step according to your brief.",
          intro: "Tell us what you are searching for, selling, or validating so we can answer with real context instead of a generic brochure.",
          submit: "Request information",
          tab: "Request information",
          title: "Low-friction path for buyers, sellers, and investors"
        },
        title: "One clear place to ask, qualify, and move the conversation forward.",
        viewing: {
          expectation: "We reply with a proposed time window, route clarification, or the most useful follow-up for the property.",
          intro: "Share your preferred time windows and the property context so the viewing request feels serious from the first message.",
          submit: "Book viewing",
          tab: "Book viewing",
          title: "Viewing-first flow for higher-intent prospects"
        }
      },
      faq: {
        body: "The FAQ removes the usual last objections before a lead commits to ask for details or schedule a visit.",
        eyebrow: "Objection handling",
        items: [
          {
            answer: "Yes. We work on both sides of the transaction, so the site supports buyer enquiries, property capture, and valuation-led follow-up in the same structure.",
            question: "Do you work with both buyers and sellers?"
          },
          {
            answer: "Yes. We can route interest toward a viewing request, a direct information request, or a valuation conversation depending on the stage and the asset.",
            question: "Can this handle both information requests and viewings?"
          },
          {
            answer: "That is the point. The property preview helps filter interest while the local positioning and advisor section reduce the feeling of browsing a cloned portal.",
            question: "What if my listings are similar to what people already see on portals?"
          },
          {
            answer: "Yes. The modular structure is designed for future city, district, or property-type variants without forcing a redesign from scratch.",
            question: "Can this scale into city or area-specific real estate pages?"
          }
        ],
        title: "Questions the page answers before they become a reason to leave."
      },
      featured: {
        body:
          "The listings preview works as a qualification layer: clear segments, better narrative, and enough detail to move someone from curiosity into a real enquiry.",
        categories: {
          homes: {
            label: "Residential",
            properties: [
              {
                area: "Jeronimos",
                badge: "Move-in ready",
                detail: "Quiet, renovated apartment with a clear premium positioning for families and private buyers looking for immediate fit.",
                price: "EUR 2.45M",
                specs: ["3 beds", "220 m²", "Terrace"],
                title: "Light-filled residence near Retiro"
              },
              {
                area: "El Viso",
                badge: "Exclusive listing",
                detail: "Private villa-led advisory positioning with outdoor space, controlled access, and a presentation built for discreet demand.",
                price: "EUR 4.9M",
                specs: ["5 beds", "520 m²", "Garden"],
                title: "Contemporary villa with private garden"
              }
            ]
          },
          investments: {
            label: "Investment",
            properties: [
              {
                area: "Chamberi",
                badge: "Yield focus",
                detail: "Renovated building unit package presented for buyers who need clarity on demand profile, rental fit, and near-term upside.",
                price: "From EUR 890K",
                specs: ["3 units", "Rented area", "Prime access"],
                title: "Compact rental portfolio in Chamberi"
              },
              {
                area: "Trafalgar",
                badge: "Value-add",
                detail: "Asset with repositioning room, strong neighborhood pull, and an acquisition angle explained beyond the portal headline.",
                price: "EUR 1.65M",
                specs: ["248 m²", "Corner unit", "Repositioning"],
                title: "Repositionable mixed-use asset"
              }
            ]
          },
          newBuild: {
            label: "New build",
            properties: [
              {
                area: "Valdebebas",
                badge: "Launch preview",
                detail: "New-build collection presented with selection logic, family-oriented copy, and a clear path into guided interest capture.",
                price: "From EUR 690K",
                specs: ["2-4 beds", "Amenities", "Parking"],
                title: "Private development with shared amenities"
              },
              {
                area: "Aravaca",
                badge: "Family living",
                detail: "Townhouse release positioned around lifestyle, commute, and outdoor space instead of a generic new-build sheet.",
                price: "From EUR 1.2M",
                specs: ["4 beds", "Pool", "Garden"],
                title: "Townhouses for family relocation"
              }
            ]
          }
        },
        eyebrow: "Property discovery",
        title: "Featured properties become easier to scan and easier to trust."
      },
      finalCta: {
        body:
          "Use the demo as a premium real estate base and adapt it to your city, stock profile, advisory model, and lead flow.",
        chips: ["Residential", "Prime listings", "Seller capture", "Area positioning"],
        primary: "Request this direction",
        secondary: "View contact route",
        title: "A real estate website should filter, reassure, and create movement toward the next conversation."
      },
      hero: {
        badges: ["Prime market focus", "Buyer and seller journeys", "Local area positioning", "Lead-ready forms"],
        body:
          "A premium bilingual demo for agencies that need better property presentation, stronger local trust, and cleaner conversion paths toward information requests and viewings.",
        eyebrow: "Real estate discovery demo",
        primary: "Request information",
        secondary: "Browse listings",
        stats: [
          { detail: "for information and viewing intent", label: "Conversion paths", value: "2" },
          { detail: "ready to scale by area or city", label: "Local market modules", value: "3" },
          { detail: "buyer, seller, and investor-oriented", label: "Commercial directions", value: "3" }
        ],
        title: "Present properties with more confidence and move interest toward real conversations."
      },
      services: {
        body:
          "The service layer supports the three most useful commercial routes for a premium agency: advising buyers, capturing sellers, and supporting investor decisions.",
        eyebrow: "Service structure",
        items: [
          {
            body: "Clear stock presentation, shortlist guidance, area read, and better context before a first viewing request.",
            bullets: ["Search briefing", "Shortlist curation", "Viewing prep"],
            title: "Buyer advisory"
          },
          {
            body: "Valuation-led contact path with enough trust, positioning, and process clarity to make capture feel serious.",
            bullets: ["Valuation context", "Positioning plan", "Launch sequencing"],
            title: "Seller representation"
          },
          {
            body: "Commercial framing for yield, repositioning, and asset selection without forcing the whole site into an investor-only tone.",
            bullets: ["Asset filtering", "Deal narrative", "Decision support"],
            title: "Investor search"
          }
        ],
        title: "The site sells more than stock: it sells the agency’s read of the market."
      },
      team: {
        body: "People still trust people in real estate. The team block makes that trust visible without feeling like a generic corporate bio grid.",
        eyebrow: "Advisors with names and faces",
        items: [
          {
            body: "Leads family-buying briefs, school-area moves, and premium owner guidance with a calm, high-trust tone.",
            name: "Lucia Romero",
            role: "Residential advisor"
          },
          {
            body: "Supports investment-led searches, repositionable assets, and commercial framing for private buyers moving quickly.",
            name: "Daniel Sanz",
            role: "Investment advisor"
          },
          {
            body: "Coordinates seller-side launches, valuation context, and the handoff from first enquiry to prepared visit.",
            name: "Marta Ferrer",
            role: "Property acquisition lead"
          }
        ],
        title: "The agency feels accountable because the advisory team is part of the page."
      },
      testimonials: {
        body: "Testimonials sit close to the trust case: clearer process, better filtering, and a calmer feeling before the first visit.",
        eyebrow: "Trust signals",
        items: [
          {
            author: "Ana and Javier",
            quote: "We stopped feeling like we were browsing random portal duplicates. The agency clearly understood what would actually fit us.",
            role: "Buyer brief in Salamanca"
          },
          {
            author: "Mercedes L.",
            quote: "The valuation conversation felt measured and credible from the first contact. It was much easier to trust the launch strategy.",
            role: "Seller advisory in El Viso"
          },
          {
            author: "Private investor group",
            quote: "What worked was the local clarity. We had better asset context before scheduling anything, which saved time on both sides.",
            role: "Off-market acquisition search"
          }
        ],
        title: "Proof sits next to the promise, not hidden after it."
      },
      trust: {
        items: [
          {
            detail: "buyers, sellers, and investors",
            label: "Journeys aligned",
            value: "3"
          },
          {
            detail: "positioning, stock, and human trust",
            label: "Key conversion layers",
            value: "4"
          },
          {
            detail: "routing for real requests and prepared visits",
            label: "Lead intent modes",
            value: "2"
          }
        ],
        points: [
          "Clear CTA hierarchy from the hero",
          "Property discovery that qualifies instead of overwhelms",
          "Area expertise that supports local SEO and trust",
          "Accessible forms with a lower-friction path to enquire"
        ]
      }
    },
    es: {
      areas: {
        body:
          "Las mejores webs inmobiliarias no solo enseñan producto. Explican qué cambia entre zonas y por qué un comprador, vendedor o inversor debería confiar en tu lectura local.",
        eyebrow: "Posicionamiento por mercado local",
        items: [
          {
            body: "Demanda familiar, vivienda reformada y absorción fuerte convierten esta zona en un territorio ideal para residencial premium.",
            stat: "Alta demanda",
            title: "Salamanca"
          },
          {
            body: "Apetito inversor, stock flexible y demanda digital hacen que Chamberi funcione muy bien para un discurso refined buy-to-let.",
            stat: "Lista para inversión",
            title: "Chamberí"
          },
          {
            body: "Vivienda premium, calles tranquilas y cliente privado convierten esta zona en una referencia fuerte para búsqueda discreta y captación de propietarios.",
            stat: "Mercado privado",
            title: "El Viso"
          }
        ],
        title: "La agencia se posiciona a través de las zonas donde realmente conoce el mercado."
      },
      enquiry: {
        body:
          "Este bloque separa el camino de conversión entre solicitud de información y coordinación de visita, reduciendo fricción para usuarios que no están en el mismo punto de decisión.",
        eyebrow: "Captación pensada por intención",
        expectation: "Seguimiento manual por email con el siguiente paso más útil según inmueble, zona y urgencia.",
        info: {
          expectation: "Te responderemos con propiedades disponibles, encaje o el siguiente paso más útil según tu contexto.",
          intro: "Cuéntanos qué estás buscando, vendiendo o validando para responder con criterio real y no con un dossier genérico.",
          submit: "Solicitar información",
          tab: "Solicitar información",
          title: "Ruta de baja fricción para comprador, propietario o inversor"
        },
        title: "Un único lugar claro para preguntar, filtrar y mover la conversación.",
        viewing: {
          expectation: "Te responderemos con propuesta de franja, aclaración de recorrido o el seguimiento más útil para el inmueble.",
          intro: "Comparte tus franjas preferidas y el contexto del inmueble para que la solicitud de visita ya salga bien orientada desde el primer mensaje.",
          submit: "Reservar visita",
          tab: "Reservar visita",
          title: "Flujo orientado a visita para leads con más intención"
        }
      },
      faq: {
        body: "La FAQ elimina las objeciones habituales antes de que un lead se decida a pedir detalles o reservar visita.",
        eyebrow: "Objeciones resueltas",
        items: [
          {
            answer: "Sí. Trabajamos ambos lados de la operación, así que la web puede sostener consultas de compra, captación de inmueble y seguimiento orientado a valoración dentro de una sola estructura.",
            question: "¿Trabajáis tanto con compradores como con vendedores?"
          },
          {
            answer: "Sí. Podemos dirigir el interés hacia solicitud de información, petición de visita o conversación de valoración según el momento y el tipo de activo.",
            question: "¿Puede combinar solicitud de información y visitas?"
          },
          {
            answer: "Precisamente por eso. El preview de propiedades ayuda a filtrar interés, mientras la capa local y el equipo asesor reducen la sensación de estar viendo un portal clonado.",
            question: "¿Y si mis inmuebles se parecen a lo que ya aparece en portales?"
          },
          {
            answer: "Sí. La estructura modular está pensada para futuras variantes por ciudad, distrito o tipología sin obligar a rehacer la web desde cero.",
            question: "¿Se puede escalar a páginas por ciudad o por zona?"
          }
        ],
        title: "Preguntas que la página responde antes de convertirse en una razón para salir."
      },
      featured: {
        body:
          "El preview de propiedades funciona como capa de cualificación: segmentos claros, mejor narrativa y suficiente detalle para mover a alguien desde la curiosidad hasta una consulta real.",
        categories: {
          homes: {
            label: "Residencial",
            properties: [
              {
                area: "Jerónimos",
                badge: "Lista para entrar",
                detail: "Piso reformado y silencioso con una presentación premium pensada para familias y compradores privados que buscan encaje inmediato.",
                price: "2,45 M€",
                specs: ["3 dormitorios", "220 m²", "Terraza"],
                title: "Residencia luminosa junto al Retiro"
              },
              {
                area: "El Viso",
                badge: "Captación exclusiva",
                detail: "Posicionamiento de villa privada con jardín, acceso controlado y una lectura comercial pensada para demanda discreta.",
                price: "4,9 M€",
                specs: ["5 dormitorios", "520 m²", "Jardín"],
                title: "Villa contemporánea con jardín privado"
              }
            ]
          },
          investments: {
            label: "Inversión",
            properties: [
              {
                area: "Chamberí",
                badge: "Enfoque rentabilidad",
                detail: "Paquete de unidades reformadas explicado para compradores que necesitan claridad en demanda, encaje en alquiler y recorrido cercano.",
                price: "Desde 890 mil €",
                specs: ["3 unidades", "Zona alquilada", "Acceso prime"],
                title: "Cartera compacta en Chamberí"
              },
              {
                area: "Trafalgar",
                badge: "Value-add",
                detail: "Activo con margen de reposicionamiento, barrio con mucha tracción y una narrativa comercial más útil que el titular típico de portal.",
                price: "1,65 M€",
                specs: ["248 m²", "Esquina", "Reposicionamiento"],
                title: "Activo mixto con potencial de reposición"
              }
            ]
          },
          newBuild: {
            label: "Obra nueva",
            properties: [
              {
                area: "Valdebebas",
                badge: "Lanzamiento",
                detail: "Colección de obra nueva presentada con lógica de selección, copy familiar y una captación guiada mejor resuelta.",
                price: "Desde 690 mil €",
                specs: ["2-4 dormitorios", "Amenities", "Garaje"],
                title: "Promoción privada con zonas comunes"
              },
              {
                area: "Aravaca",
                badge: "Vida familiar",
                detail: "Lanzamiento de adosados orientado a estilo de vida, conexión diaria y espacio exterior, no a una ficha genérica de promoción.",
                price: "Desde 1,2 M€",
                specs: ["4 dormitorios", "Piscina", "Jardín"],
                title: "Adosados para cambio de vivienda familiar"
              }
            ]
          }
        },
        eyebrow: "Descubrimiento de propiedades",
        title: "Las propiedades destacadas se entienden más rápido y generan más confianza."
      },
      finalCta: {
        body:
          "Usa esta demo como base premium para inmobiliaria y adáptala a tu ciudad, tu tipo de stock, tu forma de asesorar y tu flujo de leads.",
        chips: ["Residencial", "Prime listings", "Captación de propietarios", "Posicionamiento local"],
        primary: "Pedir esta dirección",
        secondary: "Ver vía de contacto",
        title: "Una web inmobiliaria debería filtrar, tranquilizar y empujar hacia la siguiente conversación."
      },
      hero: {
        badges: ["Foco en mercado prime", "Rutas para comprador y vendedor", "Posicionamiento por zonas", "Formularios listos para captar"],
        body:
          "Una demo premium bilingüe para agencias que necesitan presentar mejor sus propiedades, reforzar confianza local y ordenar el paso hacia información o visita.",
        eyebrow: "Demo para discovery inmobiliario",
        primary: "Solicitar información",
        secondary: "Ver propiedades",
        stats: [
          { detail: "para intención de información y visita", label: "Caminos de conversión", value: "2" },
          { detail: "listas para escalar por zona o ciudad", label: "Capas de mercado local", value: "3" },
          { detail: "orientadas a comprador, vendedor e inversor", label: "Direcciones comerciales", value: "3" }
        ],
        title: "Presenta propiedades con más criterio y mueve el interés hacia conversaciones reales."
      },
      services: {
        body:
          "La capa de servicios sostiene las tres rutas comerciales más útiles para una agencia premium: acompañar al comprador, captar propietario y ayudar a decidir al inversor.",
        eyebrow: "Estructura de servicios",
        items: [
          {
            body: "Presentación clara del stock, shortlist guiada, lectura de zona y más contexto antes de pedir una primera visita.",
            bullets: ["Briefing de búsqueda", "Shortlist curado", "Preparación de visita"],
            title: "Asesoría al comprador"
          },
          {
            body: "Ruta de contacto orientada a valoración con suficiente confianza, posicionamiento y claridad de proceso para que la captación se sienta seria.",
            bullets: ["Contexto de valoración", "Plan de posicionamiento", "Secuencia de salida"],
            title: "Representación del vendedor"
          },
          {
            body: "Marco comercial para rentabilidad, reposicionamiento y selección de activos sin convertir toda la web en un discurso exclusivamente inversor.",
            bullets: ["Filtrado de activos", "Narrativa de operación", "Apoyo a la decisión"],
            title: "Búsqueda para inversión"
          }
        ],
        title: "La web vende más que producto: vende la lectura de mercado de la agencia."
      },
      team: {
        body: "En inmobiliaria la confianza sigue pasando por personas. El bloque de equipo la hace visible sin caer en una cuadrícula corporativa genérica.",
        eyebrow: "Asesores con nombre y cara",
        items: [
          {
            body: "Lidera búsquedas familiares, cambios de vivienda por zona escolar y acompañamiento a propietario premium con un tono sereno y fiable.",
            name: "Lucía Romero",
            role: "Asesora residencial"
          },
          {
            body: "Acompaña búsquedas de inversión, activos con potencial de reposicionamiento y decisiones rápidas con una lectura comercial clara.",
            name: "Daniel Sanz",
            role: "Asesor de inversión"
          },
          {
            body: "Coordina lanzamientos de captación, contexto de valoración y el paso desde la primera consulta hasta la visita bien preparada.",
            name: "Marta Ferrer",
            role: "Responsable de captación"
          }
        ],
        title: "La agencia se siente responsable porque el equipo asesor forma parte de la página."
      },
      testimonials: {
        body: "Los testimonios se colocan junto al caso de confianza: proceso más claro, mejor filtrado y menos ruido antes de la primera visita.",
        eyebrow: "Señales de confianza",
        items: [
          {
            author: "Ana y Javier",
            quote: "Dejamos de sentir que estábamos viendo duplicados de portal. La agencia entendió muy bien qué nos podía encajar de verdad.",
            role: "Búsqueda de compra en Salamanca"
          },
          {
            author: "Mercedes L.",
            quote: "La conversación de valoración fue medida y creíble desde el primer contacto. Fue mucho más fácil confiar en la estrategia de salida.",
            role: "Captación en El Viso"
          },
          {
            author: "Grupo inversor privado",
            quote: "Lo que funcionó fue la claridad local. Llegábamos a la visita con más contexto del activo y perdíamos menos tiempo en ambos lados.",
            role: "Búsqueda off-market"
          }
        ],
        title: "La prueba se coloca junto a la promesa, no escondida detrás."
      },
      trust: {
        items: [
          {
            detail: "para comprador, vendedor e inversor",
            label: "Recorridos alineados",
            value: "3"
          },
          {
            detail: "posicionamiento, producto y confianza humana",
            label: "Capas clave de conversión",
            value: "4"
          },
          {
            detail: "para consultas reales y visitas preparadas",
            label: "Modos de intención",
            value: "2"
          }
        ],
        points: [
          "Jerarquía de CTA clara desde el hero",
          "Discovery de propiedades que filtra sin saturar",
          "Experiencia local que ayuda a SEO y confianza",
          "Formularios accesibles con una ruta de contacto más ligera"
        ]
      }
    }
  });

  const featureImages = demo.assets.listingImages;
  const areaImages = demo.assets.areaImages;
  const teamImages = demo.assets.teamImages;
  const featuredTabs = [
    {
      key: "homes",
      label: copy.featured.categories.homes.label,
      properties: copy.featured.categories.homes.properties.map((item, index) => ({
        ...item,
        image: featureImages[index]
      }))
    },
    {
      key: "investments",
      label: copy.featured.categories.investments.label,
      properties: copy.featured.categories.investments.properties.map((item, index) => ({
        ...item,
        image: featureImages[index + 2]
      }))
    },
    {
      key: "new-build",
      label: copy.featured.categories.newBuild.label,
      properties: copy.featured.categories.newBuild.properties.map((item, index) => ({
        ...item,
        image: featureImages[index + 4]
      }))
    }
  ];
  const serviceIcons = [Home, HeartHandshake, Building2] as const;
  const areaCards = copy.areas.items.map((item, index) => ({
    ...item,
    image: areaImages[index]
  }));
  const teamCards = copy.team.items.map((item, index) => ({
    ...item,
    image: teamImages[index]
  }));

  return (
    <div
      className="min-h-screen bg-[#efe7dc] text-[color:var(--estate-ink)] [background-image:radial-gradient(circle_at_top,rgba(122,98,77,0.14),transparent_22%),radial-gradient(circle_at_85%_12%,rgba(111,140,132,0.18),transparent_18%),linear-gradient(180deg,#f1e9df,#e8dfd1)]"
      style={pageStyle}
    >
      <div className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 rounded-full border border-black/8 bg-white/72 px-4 py-3 shadow-[0_20px_60px_rgba(20,16,12,0.08)] backdrop-blur-xl sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#102336] text-white">
                <Compass className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--estate-muted)]">
                  {demo.pageMeta.businessName}
                </p>
                <p className="text-sm text-[#102336]">{demo.pageMeta.sector}</p>
              </div>
            </div>
            <nav className="hidden items-center gap-5 lg:flex">
              {demo.navigation.map((item) => (
                <a className="text-sm text-[color:var(--estate-muted)] transition hover:text-[#102336]" href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Button href="#enquiry" variant="light">
                {copy.hero.primary}
              </Button>
            </div>
          </div>
        </header>
      </div>

      <main className="pb-16">
        <section className="mx-auto grid max-w-[1600px] gap-10 px-4 pb-20 pt-6 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-28 lg:pt-10">
          <div className="flex flex-col justify-center">
            <Reveal>
              <Badge className="border-black/10 bg-white/72 text-[#5f4b3a]">{copy.hero.eyebrow}</Badge>
            </Reveal>
            <RevealText as="h1" className="mt-6 max-w-[11ch] font-display text-[clamp(3.3rem,8vw,7rem)] leading-[0.86] tracking-[-0.06em] text-[color:var(--estate-ink)]">
              {copy.hero.title}
            </RevealText>
            <Reveal as="p" className="mt-6 max-w-[42rem] text-base leading-8 text-[color:var(--estate-muted)] sm:text-lg">
              {copy.hero.body}
            </Reveal>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {copy.hero.badges.map((item) => (
                <Badge className="border-black/10 bg-white/68 text-[#425160]" key={item}>
                  {item}
                </Badge>
              ))}
            </div>

            <RevealCta className="mt-8 flex flex-wrap gap-3">
              <Button href="#enquiry">
                {copy.hero.primary}
              </Button>
              <Button href="#featured" variant="light">
                {copy.hero.secondary}
              </Button>
            </RevealCta>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {copy.hero.stats.map((item) => (
                <MetricCard detail={item.detail} key={item.label} label={item.label} value={item.value} />
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="overflow-hidden border-black/8 bg-white/72 p-0 text-[color:var(--estate-ink)]">
              <div className="relative aspect-[4/5] min-h-[26rem]">
                <Image
                  alt={demo.pageMeta.businessName}
                  className="object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  src={demo.pageMeta.heroImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,35,54,0.02),rgba(16,35,54,0.5))]" />
                <div className="absolute inset-x-4 bottom-4">
                  <div className="rounded-[24px] border border-white/16 bg-black/28 p-5 text-white backdrop-blur-xl">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/68">
                      {demo.pageMeta.styleVariant}
                    </p>
                    <p className="mt-3 max-w-[24rem] text-sm leading-7 text-white/86">
                      {demo.pageMeta.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid gap-4 sm:grid-cols-[1.02fr_0.98fr]">
              <Card className="border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--estate-muted)]">
                  {copy.trust.items[0].label}
                </p>
                <div className="mt-4 flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[color:var(--estate-mint)]" />
                  <p className="text-sm leading-7 text-[color:var(--estate-muted)]">
                    {copy.trust.points[0]}
                  </p>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <MapPinned className="mt-1 h-5 w-5 shrink-0 text-[color:var(--estate-accent)]" />
                  <p className="text-sm leading-7 text-[color:var(--estate-muted)]">
                    {copy.trust.points[2]}
                  </p>
                </div>
              </Card>

              <Card className="overflow-hidden border-black/8 bg-white/72 p-0 text-[color:var(--estate-ink)]">
                <div className="relative aspect-[4/3]">
                  <Image
                    alt={`${demo.pageMeta.businessName} secondary visual`}
                    className="object-cover"
                    fill
                    sizes="(min-width: 640px) 25vw, 100vw"
                    src={demo.assets.heroSecondaryImage}
                  />
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8" id="featured">
          <SectionHeading body={copy.featured.body} eyebrow={copy.featured.eyebrow} title={copy.featured.title} />
          <Tabs className="mt-10" defaultValue={featuredTabs[0].key}>
            <TabsList className="max-w-max">
              {featuredTabs.map((tab) => (
                <TabsTrigger key={tab.key} value={tab.key}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {featuredTabs.map((tab) => (
              <TabsContent key={tab.key} value={tab.key}>
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  {tab.properties.map((item) => (
                    <PropertyCard item={item} key={item.title} />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8" id="services">
          <SectionHeading body={copy.services.body} eyebrow={copy.services.eyebrow} title={copy.services.title} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {copy.services.items.map((item, index) => (
              <ServiceCard
                body={item.body}
                bullets={item.bullets}
                icon={serviceIcons[index]}
                key={item.title}
                title={item.title}
              />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8">
          <div className={cn(panelClass, "grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.86fr_1.14fr] lg:p-10")}>
            <div>
              <Badge className="border-black/10 bg-white/72 text-[#5f4b3a]">
                {copy.testimonials.eyebrow}
              </Badge>
              <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(2.5rem,4vw,4.6rem)] leading-[0.9] tracking-[-0.05em]">
                {copy.testimonials.title}
              </h2>
              <p className="mt-5 max-w-[34rem] text-base leading-8 text-[color:var(--estate-muted)]">
                {copy.testimonials.body}
              </p>

              <div className="mt-8 grid gap-4">
                {copy.trust.items.map((item) => (
                  <div className="rounded-[24px] border border-black/8 bg-white/68 px-5 py-5" key={item.label}>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--estate-muted)]">{item.label}</p>
                    <div className="mt-3 flex items-end gap-3">
                      <p className="font-display text-[2rem] leading-[0.9] tracking-[-0.05em] text-[#102336]">{item.value}</p>
                      <p className="pb-1 text-sm text-[color:var(--estate-muted)]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {copy.testimonials.items.map((item) => (
                <TestimonialCard author={item.author} key={item.author} quote={item.quote} role={item.role} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8" id="areas">
          <SectionHeading body={copy.areas.body} eyebrow={copy.areas.eyebrow} title={copy.areas.title} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {areaCards.map((item) => (
              <AreaCard item={item} key={item.title} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8" id="team">
          <SectionHeading body={copy.team.body} eyebrow={copy.team.eyebrow} title={copy.team.title} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {teamCards.map((item) => (
              <AgentCard item={item} key={item.name} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading align="center" body={copy.faq.body} eyebrow={copy.faq.eyebrow} title={copy.faq.title} />
          <Accordion className="mx-auto mt-10 max-w-4xl">
            {copy.faq.items.map((item, index) => (
              <AccordionItem defaultOpen={index === 0} key={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8" id="enquiry">
          <div className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,#102336,#0b1a29)] px-6 py-8 text-white shadow-[0_34px_120px_rgba(12,16,24,0.26)] sm:px-8 sm:py-10 lg:px-10">
            <SectionHeading
              body={copy.enquiry.body}
              eyebrow={copy.enquiry.eyebrow}
              title={copy.enquiry.title}
              tone="light"
            />
            <p className="mt-5 max-w-[44rem] text-sm leading-8 text-white/72">{copy.enquiry.expectation}</p>

            <Tabs className="mt-10" defaultValue="info">
              <TabsList className="max-w-max border-white/10 bg-white/[0.06]">
                <TabsTrigger value="info">
                  {copy.enquiry.info.tab}
                </TabsTrigger>
                <TabsTrigger value="viewing">{copy.enquiry.viewing.tab}</TabsTrigger>
              </TabsList>

              <TabsContent value="info">
                <div className="mt-6 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
                  <Card className="border-white/10 bg-white/[0.06] text-white">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#9fe4ee]">{copy.enquiry.info.title}</p>
                    <p className="mt-4 text-sm leading-8 text-white/74">{copy.enquiry.info.intro}</p>
                    <ul className="mt-6 grid gap-3">
                      {copy.trust.points.map((point) => (
                        <li className="flex items-start gap-3 text-sm leading-7 text-white/72" key={point}>
                          <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-[#9fe4ee]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                  <ContactForm
                    defaultMessage={locale === "en" ? "I would like more information about this type of real estate website." : "Me gustaría recibir más información sobre este tipo de web inmobiliaria."}
                    defaultSubject={locale === "en" ? "Real estate website enquiry" : "Consulta sobre web inmobiliaria"}
                    expectationText={copy.enquiry.info.expectation}
                    hideSubject
                    introEyebrow={copy.enquiry.info.tab}
                    introText={copy.enquiry.info.intro}
                    messageLabel={locale === "en" ? "Property, area, or agency context" : "Contexto de inmueble, zona o agencia"}
                    messagePlaceholder={
                      locale === "en"
                        ? "Tell us the property profile, city, lead goal, or the kind of listings and sellers you want to attract."
                        : "Cuéntanos perfil de inmueble, ciudad, objetivo de captación o el tipo de stock y propietarios que quieres atraer."
                    }
                    showAttachments={false}
                    source="real-estate-demo-info"
                    submitLabel={copy.enquiry.info.submit}
                    successTitle={copy.enquiry.info.tab}
                  />
                </div>
              </TabsContent>

              <TabsContent value="viewing">
                <div className="mt-6 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
                  <Card className="border-white/10 bg-white/[0.06] text-white">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#9fe4ee]">{copy.enquiry.viewing.title}</p>
                    <p className="mt-4 text-sm leading-8 text-white/74">{copy.enquiry.viewing.intro}</p>
                    <div className="mt-6 grid gap-4">
                      <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">
                          {locale === "en" ? "Recommended details" : "Detalles recomendados"}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-white/74">
                          {locale === "en"
                            ? "Reference property, area, preferred time windows, and the question you want clarified before the visit."
                            : "Inmueble de referencia, zona, franjas preferidas y la duda que quieres resolver antes de la visita."}
                        </p>
                      </div>
                      <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">
                          {locale === "en" ? "Secondary route" : "Ruta secundaria"}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-white/74">
                          {locale === "en"
                            ? "If the request still needs context, the enquiry tab keeps the lead moving without forcing a hard commitment."
                            : "Si la solicitud todavía necesita contexto, la pestaña de información mantiene vivo el lead sin forzar un compromiso duro."}
                        </p>
                      </div>
                    </div>
                  </Card>
                  <CallRequestForm
                    expectationText={copy.enquiry.viewing.expectation}
                    introEyebrow={copy.enquiry.viewing.tab}
                    introText={copy.enquiry.viewing.intro}
                    source="real-estate-demo-viewing"
                    submitLabel={copy.enquiry.viewing.submit}
                    successTitle={copy.enquiry.viewing.tab}
                  />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-[34px] border border-black/8 bg-white/78 px-6 py-8 shadow-[0_26px_100px_rgba(20,16,12,0.08)] sm:px-8 sm:py-10 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <Badge className="border-black/10 bg-white/72 text-[#5f4b3a]">
                  {locale === "en" ? "Conversion-ready finale" : "Cierre orientado a conversión"}
                </Badge>
                <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(2.4rem,4vw,4.8rem)] leading-[0.9] tracking-[-0.055em]">
                  {copy.finalCta.title}
                </h2>
                <p className="mt-5 max-w-[42rem] text-base leading-8 text-[color:var(--estate-muted)]">
                  {copy.finalCta.body}
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {copy.finalCta.chips.map((chip) => (
                    <Badge className="border-black/10 bg-white/72 text-[#425160]" key={chip}>
                      {chip}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={demo.quoteHref}>
                  {copy.finalCta.primary}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/contact" variant="light">
                  {copy.finalCta.secondary}
                </Button>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Card className="border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
                <Sparkles className="h-5 w-5 text-[color:var(--estate-accent)]" />
                <p className="mt-4 text-sm leading-7 text-[color:var(--estate-muted)]">
                  {locale === "en"
                    ? "Built to support premium stock, seller capture, and better first conversations."
                    : "Pensada para sostener stock premium, captación de propietarios y mejores primeras conversaciones."}
                </p>
              </Card>
              <Card className="border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
                <CalendarDays className="h-5 w-5 text-[color:var(--estate-mint)]" />
                <p className="mt-4 text-sm leading-7 text-[color:var(--estate-muted)]">
                  {locale === "en"
                    ? "Modular enough for future city, district, or property-type variants."
                    : "Lo bastante modular como para crecer a futuras variantes por ciudad, distrito o tipología."}
                </p>
              </Card>
              <Card className="border-black/8 bg-white/72 text-[color:var(--estate-ink)]">
                <PhoneCall className="h-5 w-5 text-[#102336]" />
                <p className="mt-4 text-sm leading-7 text-[color:var(--estate-muted)]">
                  {locale === "en"
                    ? "The contact path stays visible without flattening the premium tone of the page."
                    : "La ruta de contacto sigue visible sin rebajar el tono premium de toda la página."}
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />
    </div>
  );
}
