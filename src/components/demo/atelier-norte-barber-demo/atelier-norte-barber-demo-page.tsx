"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { BookingForm } from "@/components/marketing/booking-form";
import { useLocale } from "@/components/i18n/locale-provider";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AtelierNorteBarberDemoDefinition } from "@/lib/demo/atelier-norte-barber-demo";
import { cn } from "@/lib/utils";

const shellClass = "mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-20 sm:py-24 lg:py-28";
const displayFontClass =
  "[font-family:\"Iowan Old Style\",\"Palatino Linotype\",\"Book Antiqua\",Georgia,serif]";
const bodyFontClass =
  "[font-family:\"Avenir Next\",\"Plus Jakarta Sans\",\"Segoe UI\",sans-serif]";

function getThemeStyle(): CSSProperties {
  return {
    "--atelier-bg": "#070707",
    "--atelier-bg-soft": "#111110",
    "--atelier-ink": "#f5efe7",
    "--atelier-muted": "rgba(245, 239, 231, 0.72)",
    "--atelier-line": "rgba(245, 239, 231, 0.12)",
    "--atelier-line-strong": "rgba(245, 239, 231, 0.22)",
    "--atelier-accent": "#c89d63",
    "--atelier-accent-strong": "#8f6438",
    "--atelier-accent-soft": "rgba(200, 157, 99, 0.16)",
    "--atelier-panel": "rgba(17, 17, 16, 0.8)",
    "--atelier-panel-soft": "rgba(23, 22, 20, 0.64)"
  } as CSSProperties;
}

function Surface({
  children,
  className,
  strong = false
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-[color:var(--atelier-line)] backdrop-blur-2xl",
        strong && "border-[color:var(--atelier-line-strong)]",
        className
      )}
      style={{
        backgroundColor: strong ? "var(--atelier-panel)" : "var(--atelier-panel-soft)",
        backgroundImage: strong
          ? "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)), linear-gradient(135deg, rgba(255,255,255,0.04), transparent 64%)"
          : "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
        boxShadow: strong ? "0 34px 120px rgba(0,0,0,0.34)" : "0 24px 80px rgba(0,0,0,0.24)"
      }}
    >
      {children}
    </div>
  );
}

function SectionLead({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn("space-y-5", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}
      preset="text"
    >
      <p className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--atelier-muted)]">{eyebrow}</p>
      <h2
        className={cn(
          displayFontClass,
          "text-[clamp(2.7rem,5vw,5rem)] leading-[0.92] tracking-[-0.055em] text-[color:var(--atelier-ink)]"
        )}
      >
        {title}
      </h2>
      <p className="text-base leading-8 text-[color:var(--atelier-muted)]">{description}</p>
    </Reveal>
  );
}

function ServiceRow({
  description,
  duration,
  name,
  price,
  points,
  buttonLabel
}: {
  description: string;
  duration: string;
  name: string;
  price: string;
  points: readonly string[];
  buttonLabel: string;
}) {
  return (
    <div className="grid gap-6 border-b border-[color:var(--atelier-line)] py-7 lg:grid-cols-[1.15fr_0.85fr_0.8fr] lg:items-start">
      <div>
        <h3 className="text-2xl font-medium text-[color:var(--atelier-ink)]">{name}</h3>
        <p className="mt-3 max-w-[46ch] text-sm leading-7 text-[color:var(--atelier-muted)]">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {points.map((item) => (
          <span
            className="rounded-full border border-[color:var(--atelier-line)] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[color:var(--atelier-muted)]"
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4 lg:justify-end">
        <div className="text-left lg:text-right">
          <p className="text-lg font-semibold text-[color:var(--atelier-ink)]">{price}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[color:var(--atelier-muted)]">{duration}</p>
        </div>
        <Button className="shrink-0" data-cta="service-booking" href="#booking" variant="secondary">
          {buttonLabel}
        </Button>
      </div>
    </div>
  );
}

function TeamCard({
  bio,
  image,
  name,
  role,
  specialties
}: {
  bio: string;
  image: string;
  name: string;
  role: string;
  specialties: readonly string[];
}) {
  return (
    <div className="space-y-5">
      <div className="relative aspect-[0.86] overflow-hidden rounded-[26px] border border-[color:var(--atelier-line)]">
        <Image alt={name} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 30vw" src={image} />
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--atelier-accent)]">{role}</p>
        <h3 className="mt-3 text-2xl font-medium text-[color:var(--atelier-ink)]">{name}</h3>
        <p className="mt-3 text-sm leading-7 text-[color:var(--atelier-muted)]">{bio}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {specialties.map((item) => (
          <span
            className="rounded-full bg-[color:var(--atelier-accent-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[color:var(--atelier-accent)]"
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function TestimonialCard({
  author,
  role,
  quote
}: {
  author: string;
  role: string;
  quote: string;
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <div className="flex items-center gap-1 text-[color:var(--atelier-accent)]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star className="h-4 w-4 fill-current" key={index} />
        ))}
      </div>
      <p className="mt-5 text-base leading-8 text-[color:var(--atelier-ink)]">{quote}</p>
      <div className="mt-6 border-t border-[color:var(--atelier-line)] pt-5">
        <p className="text-sm font-semibold text-[color:var(--atelier-ink)]">{author}</p>
        <p className="mt-1 text-sm text-[color:var(--atelier-muted)]">{role}</p>
      </div>
    </Surface>
  );
}

function getPageCopy(locale: "es" | "en") {
  if (locale === "en") {
    return {
      about: {
        body:
          "The shop is positioned like a premium local club: appointments over chaos, calm service language, and an atmosphere that feels sharper than a generic salon website.",
        eyebrow: "Brand and positioning",
        imageCaption: "Warm woods, controlled light, and service language that reads premium before the first booking.",
        title: "A neighborhood barbershop with stronger taste, cleaner structure, and a more direct booking path."
      },
      booking: {
        availability:
          "Visible slots are real. If one is taken before manual confirmation, the team proposes the closest alternative in the same thread.",
        body:
          "Use the real calendar to request the right slot, then keep contact open by phone, WhatsApp, or email if something needs adjusting.",
        chips: [
          "Manual confirmation",
          "WhatsApp for changes",
          "Best on mobile",
          "Walk-ins only if available"
        ],
        expectation:
          "Confirmation by email with the final slot, any adjustment, or the next useful step if the request needs a different format.",
        eyebrow: "Booking",
        submitLabel: "Book appointment",
        title: "Booking should feel quick, clear, and trustworthy from the first tap."
      },
      contact: {
        addressLabel: "Studio",
        body:
          "Local trust closes faster when the essentials are visible: where the shop is, when it opens, how to reach the team, and how fast appointment changes are handled.",
        ctaContact: "Contact the shop",
        ctaWhatsapp: "Open WhatsApp",
        eyebrow: "Location and hours",
        notes: [
          {
            body: "Barber-led appointments from Tuesday to Saturday. Walk-ins only when the chair is genuinely free.",
            title: "By appointment first"
          },
          {
            body: "Use WhatsApp for adjustments, timing changes, or to confirm the fastest slot on the same day.",
            title: "Fastest support path"
          }
        ],
        title: "Everything needed to decide and show up with confidence."
      },
      faq: {
        body: "The page removes the usual local objections before the final booking action.",
        eyebrow: "FAQ",
        items: [
          {
            answer:
              "Yes. The booking route is designed for appointments because it reduces waiting time and keeps service quality consistent. Walk-ins only happen when the chair is actually free.",
            question: "Do you take walk-ins or only appointments?"
          },
          {
            answer:
              "Haircut, fade, beard sculpting, and the house ritual include a clear duration. Extras such as hot towel finishes or styling are handled as upgrades inside the appointment.",
            question: "Can I combine haircut and beard in one booking?"
          },
          {
            answer:
              "The request is reviewed manually. If the original slot is no longer available, the team replies with the nearest alternative instead of leaving the booking hanging.",
            question: "What happens if my chosen slot has just been taken?"
          },
          {
            answer:
              "Yes. The contact path remains visible for last-minute changes, availability questions, or guidance on which service fits best.",
            question: "Can I contact the shop before booking?"
          }
        ],
        title: "Questions that usually decide whether a local visitor books now or leaves."
      },
      gallery: {
        body:
          "The imagery mix is deliberate: finished cuts, detail close-ups, and interior atmosphere so the site sells both result and experience.",
        eyebrow: "Recent work",
        items: [
          {
            caption: "Shorter maintenance cycle, tighter graduation, cleaner finish under natural light.",
            title: "Precision fade"
          },
          {
            caption: "Texture, density balance, and beard line work presented as a complete look rather than an add-on.",
            title: "Texture and beard pairing"
          },
          {
            caption: "The room helps conversion too: warm lighting, direct service flow, and no walk-in clutter in the story.",
            title: "Studio atmosphere"
          }
        ],
        title: "A premium barbershop demo needs recent work and atmosphere, not abstract placeholders."
      },
      hero: {
        badges: ["4.9 Google rating", "420 local reviews", "Manual booking confirmation"],
        description:
          "Atelier Norte combines classic barbering, modern grooming, and appointment-led service for clients who want to leave sharper and rebook without friction.",
        eyebrow: "Premium barbershop in Chamberí, Madrid",
        primaryCta: "Book appointment",
        secondaryCta: "View services",
        stats: [
          { label: "average rating", value: "4.9 / 5" },
          { label: "repeat clients", value: "82%" },
          { label: "response window", value: "< 24 h" }
        ],
        title: "Precision cuts, immaculate beard work, and a booking flow that respects the client’s time."
      },
      location: {
        hours: [
          { day: "Tuesday", value: "10:00 - 20:00" },
          { day: "Wednesday", value: "10:00 - 20:00" },
          { day: "Thursday", value: "10:00 - 21:00" },
          { day: "Friday", value: "10:00 - 21:00" },
          { day: "Saturday", value: "10:00 - 15:00" }
        ],
        mapHint: "4 minutes from Iglesia, 7 minutes from Quevedo"
      },
      proof: [
        {
          body: "A real booking route stays visible from the first screen and keeps the next step obvious on mobile.",
          title: "Direct booking"
        },
        {
          body: "Time, price, and service scope are explained before the user commits, which reduces drop-off from uncertainty.",
          title: "Service clarity"
        },
        {
          body: "Reviews, named barbers, hours, and address create local trust fast enough to support conversion.",
          title: "Local trust"
        }
      ],
      reviews: {
        body:
          "Testimonials are written like real local proof, not generic praise. They reinforce reliability, result quality, and the smoothness of the booking experience.",
        eyebrow: "Reviews",
        items: [
          {
            author: "Javier M.",
            quote:
              "The website makes the decision easy: I saw the services, booked in under a minute, and the finish matched exactly what the shop promised.",
            role: "Repeat client · Fade + beard"
          },
          {
            author: "Daniel R.",
            quote:
              "I booked from mobile on the way out of work. Clear timings, clear pricing, and they adjusted the slot by WhatsApp without any friction.",
            role: "Client · After-office appointment"
          },
          {
            author: "Álvaro S.",
            quote:
              "The team section built trust before I went. It feels like a real premium local studio, not another copied barber template.",
            role: "Client · House Ritual"
          }
        ],
        metrics: ["420 verified reviews", "4.9 Google average", "High repeat traffic"],
        title: "Trust is built before the clippers ever start."
      },
      services: {
        body:
          "The page turns the menu into a decision tool: flagship services first, compact upsells underneath, and direct booking actions next to each line item.",
        buttonLabel: "Book this",
        eyebrow: "Services and pricing",
        items: [
          {
            description:
              "Haircut design, beard balancing, hot towel prep, and finishing product for clients who want the full chair experience in one visit.",
            duration: "60 min",
            name: "House Cut + Beard",
            points: ["Signature service", "Most booked", "Style finish"],
            price: "from €48"
          },
          {
            description:
              "Sharper graduation, controlled silhouette, and a maintenance-friendly finish for clients who book precision rather than improvisation.",
            duration: "45 min",
            name: "Precision Fade",
            points: ["Fade specialist", "Detail lines", "Fast upkeep"],
            price: "from €34"
          },
          {
            description:
              "Density balancing, line work, and premium product application so the beard reads intentional instead of overworked.",
            duration: "30 min",
            name: "Beard Sculpt",
            points: ["Shape control", "Line clean-up", "Optional towel"],
            price: "from €24"
          },
          {
            description:
              "Quick grooming reset before an event, dinner, or meeting when the client needs polish without a full redesign.",
            duration: "25 min",
            name: "Express Grooming Reset",
            points: ["Quick slot", "Event ready", "Mobile-friendly booking"],
            price: "from €18"
          }
        ],
        title: "Services structured so people choose faster and book with fewer doubts."
      },
      team: {
        body:
          "Showing the team matters for conversion in local grooming. The page makes each barber legible by specialty so trust does not depend on guesswork.",
        eyebrow: "Barbers",
        items: [
          {
            bio: "Works tight fades and controlled silhouettes for clients who prioritise precision and a maintenance rhythm.",
            name: "Marco León",
            role: "Fade specialist",
            specialties: ["Shadow fades", "Tapers", "Fast rebooks"]
          },
          {
            bio: "Handles beard balance, fuller shapes, and service combinations where grooming needs to look polished without excess.",
            name: "Sergio Vidal",
            role: "Beard and grooming",
            specialties: ["Beard sculpting", "House ritual", "Finishing"]
          },
          {
            bio: "Leads texture, calmer scissor work, and modern cuts for clients who want a more editorial finish than a default neighborhood barbershop.",
            name: "Álex Guerra",
            role: "Style and texture",
            specialties: ["Texture cuts", "Scissor work", "Camera-ready styling"]
          }
        ],
        title: "Three barbers, distinct strengths, one coherent standard."
      }
    } as const;
  }

  return {
    about: {
      body:
        "La barbería se plantea como un club local premium: cita por delante del caos, lenguaje de servicio claro y una atmósfera que se siente más afinada que la web genérica de salón.",
      eyebrow: "Marca y posicionamiento",
      imageCaption: "Madera cálida, luz controlada y un lenguaje de servicio que parece premium antes de la primera reserva.",
      title: "Una barbería de barrio con más criterio, mejor estructura y una reserva mucho más directa."
    },
    booking: {
      availability:
        "Las franjas visibles son reales. Si una se ocupa antes de la confirmación manual, el equipo propone la alternativa más cercana en la misma conversación.",
      body:
        "Usa la agenda real para pedir la franja correcta y mantén abierta la vía de teléfono, WhatsApp o email si hay que ajustar algo.",
      chips: [
        "Confirmación manual",
        "WhatsApp para cambios",
        "Pensado para móvil",
        "Walk-ins solo si hay hueco"
      ],
      expectation:
        "Confirmación por email con la cita final, el ajuste necesario o el siguiente paso útil si la solicitud encaja mejor de otra forma.",
      eyebrow: "Reserva",
      submitLabel: "Reservar cita",
      title: "Reservar debe sentirse rápido, claro y fiable desde el primer toque."
    },
    contact: {
      addressLabel: "Estudio",
      body:
        "La confianza local cierra antes cuando lo esencial está visible: dónde está la barbería, cuándo abre, cómo contactar y cómo se gestionan los cambios de cita.",
      ctaContact: "Contactar con la barbería",
      ctaWhatsapp: "Abrir WhatsApp",
      eyebrow: "Ubicación y horario",
      notes: [
        {
          body: "Citas de martes a sábado con barbero asignado. Los walk-ins solo entran si la silla está realmente libre.",
          title: "Prioridad a la cita"
        },
        {
          body: "Usa WhatsApp para mover hora, resolver disponibilidad o confirmar la franja más rápida del mismo día.",
          title: "Vía más ágil"
        }
      ],
      title: "Todo lo necesario para decidir y presentarte con confianza."
    },
    faq: {
      body: "La página resuelve antes de la reserva las objeciones más habituales en captación local.",
      eyebrow: "FAQ",
      items: [
        {
          answer:
            "Sí. La ruta principal está pensada para citas porque reduce esperas y mantiene la calidad del servicio. Los walk-ins solo se atienden cuando la silla está realmente libre.",
          question: "¿Atendéis sin cita o trabajáis solo con reserva?"
        },
        {
          answer:
            "Sí. Corte, fade, barba y ritual de la casa tienen duración clara. Los extras como toalla caliente o styling se encajan como mejora dentro de la cita.",
          question: "¿Puedo combinar corte y barba en una sola reserva?"
        },
        {
          answer:
            "La solicitud se revisa manualmente. Si la franja elegida ya no está libre, el equipo responde con la alternativa más cercana en vez de dejar la reserva en el aire.",
          question: "¿Qué pasa si alguien reserva justo antes mi franja?"
        },
        {
          answer:
            "Sí. La vía de contacto sigue visible para cambios de última hora, dudas de disponibilidad o para orientarte sobre qué servicio te encaja mejor.",
          question: "¿Puedo hablar con la barbería antes de reservar?"
        }
      ],
      title: "Preguntas que suelen decidir si un visitante local reserva ahora o se va."
    },
    gallery: {
      body:
        "La mezcla de imágenes está pensada para vender resultado y experiencia: acabados reales, detalle de ejecución y atmósfera del local.",
      eyebrow: "Trabajo reciente",
      items: [
        {
          caption: "Mantenimiento corto, degradado más limpio y un acabado que aguanta bien bajo luz natural.",
          title: "Fade de precisión"
        },
        {
          caption: "Textura, densidad y trabajo de barba presentados como un look completo, no como un extra suelto.",
          title: "Textura y barba"
        },
        {
          caption: "El espacio también convierte: luz cálida, recorrido claro y cero sensación de peluquería improvisada.",
          title: "Ambiente del estudio"
        }
      ],
      title: "Una demo premium de barbería necesita trabajo reciente y atmósfera, no imágenes genéricas."
    },
    hero: {
      badges: ["4,9 en Google", "420 reseñas locales", "Confirmación manual"],
      description:
        "Atelier Norte combina barbería clásica, grooming contemporáneo y atención por cita para clientes que quieren salir afinados y volver sin fricción.",
      eyebrow: "Barbería premium en Chamberí, Madrid",
      primaryCta: "Reservar cita",
      secondaryCta: "Ver servicios",
      stats: [
        { label: "valoración media", value: "4,9 / 5" },
        { label: "clientes que repiten", value: "82%" },
        { label: "respuesta habitual", value: "< 24 h" }
      ],
      title: "Cortes de precisión, barba impecable y una reserva que respeta el tiempo del cliente."
    },
    location: {
      hours: [
        { day: "Martes", value: "10:00 - 20:00" },
        { day: "Miércoles", value: "10:00 - 20:00" },
        { day: "Jueves", value: "10:00 - 21:00" },
        { day: "Viernes", value: "10:00 - 21:00" },
        { day: "Sábado", value: "10:00 - 15:00" }
      ],
      mapHint: "A 4 minutos de Iglesia y a 7 de Quevedo"
    },
    proof: [
      {
        body: "La reserva real aparece desde el primer pantallazo y mantiene el siguiente paso visible también en móvil.",
        title: "Reserva directa"
      },
      {
        body: "Tiempo, precio y alcance del servicio quedan claros antes de reservar, lo que reduce fugas por duda.",
        title: "Servicios claros"
      },
      {
        body: "Reseñas, equipo con nombre, horario y dirección generan confianza local suficiente para apoyar la conversión.",
        title: "Confianza local"
      }
    ],
    reviews: {
      body:
        "Las reseñas están escritas como prueba local creíble, no como elogio vacío. Refuerzan fiabilidad, resultado y facilidad de la reserva.",
      eyebrow: "Reseñas",
      items: [
        {
          author: "Javier M.",
          quote:
            "La web te lo pone fácil: vi servicios, reservé en menos de un minuto y el acabado coincidió exactamente con lo que prometía la barbería.",
          role: "Cliente habitual · Fade + barba"
        },
        {
          author: "Daniel R.",
          quote:
            "Reservé desde el móvil saliendo de la oficina. Tiempos claros, precio claro y me ajustaron la franja por WhatsApp sin ninguna fricción.",
          role: "Cliente · Cita after office"
        },
        {
          author: "Álvaro S.",
          quote:
            "La parte del equipo me dio confianza antes de ir. Se siente como un estudio local premium de verdad, no como otra plantilla copiada de barbería.",
          role: "Cliente · Ritual de la casa"
        }
      ],
      metrics: ["420 reseñas verificadas", "4,9 en Google", "Mucho cliente recurrente"],
      title: "La confianza se gana antes de que empiece la máquina."
    },
    services: {
      body:
        "La página convierte la carta en una herramienta de decisión: primero los servicios bandera, después mejoras claras y, al lado, la acción de reservar.",
      buttonLabel: "Reservar",
      eyebrow: "Servicios y precios",
      items: [
        {
          description:
            "Diseño de corte, equilibrio de barba, preparación con toalla caliente y producto final para quien quiere la experiencia completa en una sola visita.",
          duration: "60 min",
          name: "Corte de la casa + barba",
          points: ["Servicio firma", "El más reservado", "Acabado completo"],
          price: "desde 48 €"
        },
        {
          description:
            "Degradado más limpio, silueta controlada y un acabado fácil de mantener para clientes que reservan precisión y no improvisación.",
          duration: "45 min",
          name: "Fade de precisión",
          points: ["Especialidad fade", "Detalle de líneas", "Mantenimiento rápido"],
          price: "desde 34 €"
        },
        {
          description:
            "Control de densidad, líneas y aplicación de producto premium para que la barba se vea intencionada y no recargada.",
          duration: "30 min",
          name: "Esculpido de barba",
          points: ["Control de forma", "Línea limpia", "Toalla opcional"],
          price: "desde 24 €"
        },
        {
          description:
            "Puesta a punto rápida antes de una cena, un evento o una reunión cuando hace falta verse fino sin rediseñar todo el corte.",
          duration: "25 min",
          name: "Reset grooming express",
          points: ["Hueco rápido", "Listo para evento", "Reserva móvil"],
          price: "desde 18 €"
        }
      ],
      title: "Servicios estructurados para que la gente elija antes y reserve con menos dudas."
    },
    team: {
      body:
        "Mostrar el equipo importa mucho en grooming local. La página hace legible a cada barbero por especialidad para que la confianza no dependa de adivinar.",
      eyebrow: "Barberos",
      items: [
        {
          bio: "Trabaja fades apretados y siluetas controladas para clientes que priorizan precisión y ritmo de mantenimiento.",
          name: "Marco León",
          role: "Especialista en fade",
          specialties: ["Shadow fades", "Tapers", "Rebook rápido"]
        },
        {
          bio: "Se centra en barba, equilibrio de densidad y servicios combinados donde el grooming debe verse pulido sin exceso.",
          name: "Sergio Vidal",
          role: "Barba y grooming",
          specialties: ["Esculpido de barba", "Ritual de la casa", "Acabados"]
        },
        {
          bio: "Lleva textura, tijera y cortes actuales para clientes que buscan un acabado más editorial que la barbería de barrio estándar.",
          name: "Álex Guerra",
          role: "Estilo y textura",
          specialties: ["Corte con textura", "Trabajo a tijera", "Styling cámara"]
        }
      ],
      title: "Tres barberos, fortalezas distintas y un estándar coherente."
    }
  } as const;
}

export function AtelierNorteBarberDemoPage({
  demo,
  slots
}: {
  demo: AtelierNorteBarberDemoDefinition;
  slots: Array<{ startsAt: Date; endsAt: Date; label: string }>;
}) {
  const { locale } = useLocale();
  const copy = getPageCopy(locale);
  const reduceMotion = useReducedMotion();
  const themeStyle = getThemeStyle();

  return (
    <main
      className={cn(
        "relative min-h-screen overflow-x-clip bg-[color:var(--atelier-bg)] text-[color:var(--atelier-ink)]",
        bodyFontClass
      )}
      style={themeStyle}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 12% 12%, rgba(200,157,99,0.18), transparent 24%)",
            "radial-gradient(circle at 84% 9%, rgba(255,255,255,0.06), transparent 18%)",
            "radial-gradient(circle at 68% 72%, rgba(200,157,99,0.12), transparent 20%)",
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)"
          ].join(", "),
          backgroundPosition: "center",
          backgroundSize: "auto, auto, auto, 110px 110px, 110px 110px"
        }}
      />

      <section className="relative min-h-[100svh] overflow-hidden">
        <motion.div
          animate={reduceMotion ? undefined : { scale: 1.03 }}
          className="absolute inset-0"
          initial={reduceMotion ? undefined : { scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
        >
          <Image
            alt={demo.pageMeta.businessName}
            className="object-cover object-center"
            fill
            priority
            sizes="100vw"
            src={demo.assets.heroImage}
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,0.88),rgba(7,7,7,0.4)_48%,rgba(7,7,7,0.76))]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.18),rgba(7,7,7,0.72)_68%,rgba(7,7,7,0.96))]" />

        <div className={cn(shellClass, "relative flex min-h-[100svh] flex-col py-6 sm:py-8 lg:py-10")}>
          <Reveal
            className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-5"
            preset="text"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.36em] text-white/54">{demo.pageMeta.businessName}</p>
              <p className="mt-2 text-sm text-white/68">{copy.hero.eyebrow}</p>
            </div>
            <nav className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-white/62">
              {demo.navigation.map((item) => (
                <a className="transition hover:text-white" href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </Reveal>

          <div className="grid flex-1 items-end gap-12 py-12 lg:grid-cols-[1.06fr_0.94fr] lg:py-16">
            <div className="max-w-[46rem]">
              <Reveal className="space-y-6" preset="text">
                <Badge className="border-white/14 bg-white/8 text-white/72">
                  {copy.hero.eyebrow}
                </Badge>
                <h1
                  className={cn(
                    displayFontClass,
                    "max-w-[12ch] text-[clamp(3.6rem,8vw,7.3rem)] leading-[0.88] tracking-[-0.06em] text-white"
                  )}
                >
                  {copy.hero.title}
                </h1>
                <p className="max-w-[36rem] text-base leading-8 text-white/78 sm:text-lg">
                  {copy.hero.description}
                </p>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="cta">
                <Button data-cta="primary-booking" href="#booking">
                  {copy.hero.primaryCta}
                </Button>
                <Button data-cta="secondary-services" href="#services" variant="secondary">
                  {copy.hero.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="metric">
                {copy.hero.badges.map((item) => (
                  <span
                    className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white/68"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </Reveal>
            </div>

            <Reveal className="lg:justify-self-end lg:self-end" preset="card">
              <Surface className="max-w-[30rem] p-6 sm:p-7" strong>
                <div className="grid gap-4 sm:grid-cols-3">
                  {copy.hero.stats.map((item) => (
                    <div
                      className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4"
                      key={item.label}
                    >
                      <p className="text-[10px] uppercase tracking-[0.26em] text-white/56">{item.label}</p>
                      <p className={cn(displayFontClass, "mt-3 text-3xl leading-[0.92] tracking-[-0.05em] text-white")}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3 text-white">
                      <CalendarDays className="h-4 w-4 text-[color:var(--atelier-accent)]" />
                      <p className="text-sm font-medium">{copy.booking.title}</p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/72">{copy.booking.body}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3 text-white">
                      <MapPin className="h-4 w-4 text-[color:var(--atelier-accent)]" />
                      <p className="text-sm font-medium">{demo.contact.address}</p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/72">{copy.location.mapHint}</p>
                  </div>
                </div>
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative border-y border-[color:var(--atelier-line)] bg-black/30">
        <div className={cn(shellClass, "grid gap-6 py-8 lg:grid-cols-3")}>
          {copy.proof.map((item) => (
            <Reveal className="space-y-3" key={item.title} preset="text">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--atelier-accent)]">{item.title}</p>
              <p className="text-sm leading-7 text-[color:var(--atelier-muted)]">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={cn(sectionClass, shellClass)} id="services">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <SectionLead
            description={copy.services.body}
            eyebrow={copy.services.eyebrow}
            title={copy.services.title}
          />
          <Reveal className="border-t border-[color:var(--atelier-line)]" preset="text">
            {copy.services.items.map((item) => (
              <ServiceRow
                buttonLabel={copy.services.buttonLabel}
                description={item.description}
                duration={item.duration}
                key={item.name}
                name={item.name}
                points={item.points}
                price={item.price}
              />
            ))}
          </Reveal>
        </div>
      </section>

      <section className={cn(sectionClass, shellClass)} id="team">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="space-y-6">
            <SectionLead
              description={copy.about.body}
              eyebrow={copy.about.eyebrow}
              title={copy.about.title}
            />
            <Reveal className="relative overflow-hidden rounded-[32px] border border-[color:var(--atelier-line)]" preset="image">
              <div className="relative aspect-[1.1]">
                <Image
                  alt={copy.about.title}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  src={demo.assets.interiorImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.08),rgba(7,7,7,0.72))]" />
                <p className="absolute inset-x-0 bottom-0 p-6 text-sm leading-7 text-white/82 sm:p-7">
                  {copy.about.imageCaption}
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionLead
              description={copy.team.body}
              eyebrow={copy.team.eyebrow}
              title={copy.team.title}
            />
            <AnimatedGrid className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3" preset="card">
              {copy.team.items.map((item, index) => (
                <TeamCard
                  bio={item.bio}
                  image={demo.assets.teamImages[index] ?? demo.assets.teamImages[0]}
                  key={item.name}
                  name={item.name}
                  role={item.role}
                  specialties={item.specialties}
                />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={cn(sectionClass, shellClass)} id="gallery">
        <SectionLead
          align="center"
          description={copy.gallery.body}
          eyebrow={copy.gallery.eyebrow}
          title={copy.gallery.title}
        />
        <AnimatedGrid className="mt-12 grid gap-5 lg:grid-cols-[1.18fr_0.82fr] xl:grid-cols-[1.05fr_0.95fr_0.95fr]" preset="image">
          {copy.gallery.items.map((item, index) => (
            <div
              className={cn(
                "relative overflow-hidden rounded-[30px] border border-[color:var(--atelier-line)]",
                index === 0 ? "xl:row-span-2" : ""
              )}
              key={item.title}
            >
              <div className={cn("relative", index === 0 ? "min-h-[520px]" : "min-h-[300px]")}>
                <Image
                  alt={item.title}
                  className="object-cover"
                  fill
                  sizes={index === 0 ? "(max-width: 1280px) 100vw, 42vw" : "(max-width: 1280px) 100vw, 28vw"}
                  src={demo.assets.galleryImages[index] ?? demo.assets.galleryImages[0]}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.76))]" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/62">{item.title}</p>
                  <p className="mt-3 max-w-[30ch] text-sm leading-7 text-white/82">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </AnimatedGrid>
      </section>

      <section className={cn(sectionClass, shellClass)} id="reviews">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLead
              description={copy.reviews.body}
              eyebrow={copy.reviews.eyebrow}
              title={copy.reviews.title}
            />
            <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="metric">
              {copy.reviews.metrics.map((item) => (
                <span
                  className="rounded-full border border-[color:var(--atelier-line)] bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[color:var(--atelier-muted)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </Reveal>
          </div>
          <AnimatedGrid className="grid gap-5 md:grid-cols-3" preset="card">
            {copy.reviews.items.map((item) => (
              <TestimonialCard author={item.author} key={item.author} quote={item.quote} role={item.role} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={cn(sectionClass, shellClass)} id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionLead
            description={copy.faq.body}
            eyebrow={copy.faq.eyebrow}
            title={copy.faq.title}
          />
          <Surface className="p-6 sm:p-7" strong>
            <Accordion>
              {copy.faq.items.map((item, index) => (
                <AccordionItem defaultOpen={index === 0} key={item.question} title={item.question}>
                  {item.answer}
                </AccordionItem>
              ))}
            </Accordion>
          </Surface>
        </div>
      </section>

      <section className={cn(sectionClass, shellClass)} id="booking">
        <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
          <div className="space-y-6">
            <SectionLead
              description={copy.booking.body}
              eyebrow={copy.booking.eyebrow}
              title={copy.booking.title}
            />
            <div className="flex flex-wrap gap-2.5">
              {copy.booking.chips.map((item) => (
                <span
                  className="rounded-full border border-[color:var(--atelier-line)] bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[color:var(--atelier-muted)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
            <BookingForm
              availabilityNote={copy.booking.availability}
              expectationText={copy.booking.expectation}
              introEyebrow={copy.booking.eyebrow}
              introText={copy.booking.body}
              slots={slots}
              source="atelier-norte-demo-booking"
              submitLabel={copy.booking.submitLabel}
            />
          </div>

          <div className="space-y-6">
            <Surface className="p-6 sm:p-7" strong>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-[color:var(--atelier-accent)]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--atelier-muted)]">
                      {copy.contact.addressLabel}
                    </p>
                    <p className="mt-2 text-base text-[color:var(--atelier-ink)]">{demo.contact.address}</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--atelier-muted)]">{copy.location.mapHint}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock3 className="mt-0.5 h-5 w-5 text-[color:var(--atelier-accent)]" />
                  <div className="w-full">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--atelier-muted)]">
                      {copy.contact.eyebrow}
                    </p>
                    <div className="mt-3 space-y-2">
                      {copy.location.hours.map((item) => (
                        <div
                          className="flex items-center justify-between gap-4 text-sm text-[color:var(--atelier-muted)]"
                          key={item.day}
                        >
                          <span>{item.day}</span>
                          <span className="text-[color:var(--atelier-ink)]">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button data-cta="contact-shop" href={demo.contact.phoneHref} variant="secondary">
                    <PhoneCall className="mr-2 h-4 w-4" />
                    {copy.contact.ctaContact}
                  </Button>
                  <Button data-cta="contact-whatsapp" href={demo.contact.whatsappHref} variant="secondary">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    {copy.contact.ctaWhatsapp}
                  </Button>
                </div>
              </div>
            </Surface>

            <Surface className="p-6 sm:p-7">
              <div className="space-y-5">
                <p className="text-sm leading-7 text-[color:var(--atelier-muted)]">{copy.contact.body}</p>
                {copy.contact.notes.map((item) => (
                  <div
                    className="rounded-[22px] border border-[color:var(--atelier-line)] bg-white/[0.03] p-4"
                    key={item.title}
                  >
                    <div className="flex items-center gap-3">
                      {item.title === copy.contact.notes[0]?.title ? (
                        <ShieldCheck className="h-4 w-4 text-[color:var(--atelier-accent)]" />
                      ) : (
                        <Sparkles className="h-4 w-4 text-[color:var(--atelier-accent)]" />
                      )}
                      <p className="text-sm font-medium text-[color:var(--atelier-ink)]">{item.title}</p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--atelier-muted)]">{item.body}</p>
                  </div>
                ))}
              </div>
            </Surface>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <CatalogDemoBridge
          backHref={demo.backHref}
          businessName={demo.pageMeta.businessName}
          quoteHref={demo.quoteHref}
          sector={demo.pageMeta.sector}
        />
      </section>
    </main>
  );
}
