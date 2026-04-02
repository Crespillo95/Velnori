import type { Locale } from "@/lib/i18n/config";

export type SaaSAutomationDemoDefinition = {
  kind: "saas-automation-platform";
  slug: string;
  identifier: string;
  demoTitle: string;
  demoDescription: string;
  quoteHref: string;
  backHref: string;
  categoryId: string;
  categorySlug: string;
  model: {
    id: string;
    name: string;
    slug: string;
    subtitle: string;
    description: string;
    visualStyle: string;
    thumbnailImage: string;
    coverImage: string;
    features: string[];
    ctaLabel: string;
  };
  showInHomeShowcase?: boolean;
  pageMeta: {
    businessName: string;
    sector: string;
    styleVariant: string;
    tagline: string;
    heroImage: string;
    primaryCta: string;
    secondaryCta: string;
    intro: string;
  };
};

export type SaaSAutomationDemoContent = {
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    trustLogos: string[];
    stats: Array<{ label: string; value: string }>;
    trustPills: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    body: string;
    items: Array<{ eyebrow: string; title: string; body: string }>;
  };
  useCases: {
    eyebrow: string;
    title: string;
    body: string;
    tabs: Array<{
      value: string;
      label: string;
      metric: string;
      title: string;
      body: string;
      bullets: string[];
      stack: string[];
    }>;
  };
  workflow: {
    eyebrow: string;
    title: string;
    body: string;
    commandBar: string;
    steps: Array<{ title: string; body: string; meta: string }>;
  };
  dashboard: {
    eyebrow: string;
    title: string;
    body: string;
    commandCenterLabel: string;
    commandCenterValue: string;
    commandCenterStatus: string;
    liveLabel: string;
    metrics: Array<{ label: string; value: string; delta: string }>;
    playbooksTitle: string;
    playbooks: Array<{ title: string; detail: string }>;
    approvalsTitle: string;
    approvals: Array<{ team: string; flow: string; status: string }>;
    activityTitle: string;
    activity: Array<{ title: string; detail: string; stamp: string }>;
  };
  roi: {
    eyebrow: string;
    title: string;
    body: string;
    items: Array<{ value: string; label: string; body: string }>;
  };
  pricing: {
    eyebrow: string;
    title: string;
    body: string;
      plans: Array<{
      name: string;
      price: string;
      cadence: string;
      description: string;
      highlight?: string;
      cta: string;
      href: string;
      features: string[];
    }>;
    note: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    body: string;
    items: Array<{ quote: string; name: string; role: string; company: string }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    body: string;
    items: Array<{ question: string; answer: string }>;
  };
  forms: {
    eyebrow: string;
    title: string;
    body: string;
    demoCard: {
      title: string;
      body: string;
      expectation: string;
      submitLabel: string;
      successTitle: string;
    };
    trialCard: {
      title: string;
      body: string;
      expectation: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      successTitle: string;
      subject: string;
    };
  };
  finalCta: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

const coverImage =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80";

export const saasAutomationDemo: SaaSAutomationDemoDefinition = {
  kind: "saas-automation-platform",
  slug: "business-automation-software",
  identifier: "saas-automation-demo-2026",
  demoTitle: "Northforge Automation Suite Demo",
  demoDescription:
    "Demo SaaS premium para software de automatización empresarial con producto claro, flujos trazables, integraciones y doble conversión a demo o prueba.",
  quoteHref: "/quote?demo=business-automation-software",
  backHref: "/catalogo",
  categoryId: "cat-saas-automation",
  categorySlug: "software-automatizacion",
  model: {
    id: "model-saas-automation-suite",
    name: "Northforge Automation Suite",
    slug: "northforge-automation-suite",
    subtitle:
      "Plataforma SaaS para automatizar ingresos, soporte y operaciones con control humano y trazabilidad.",
    description:
      "Pensada para equipos B2B que quieren unificar automatizaciones, aprobaciones y visibilidad operativa en una sola capa de producto.",
    visualStyle: "SaaS de automatización B2B",
    thumbnailImage: coverImage,
    coverImage,
    features: [
      "Centro operativo",
      "Flujos aprobables",
      "Integraciones conectadas",
      "Analítica accionable",
      "Prueba guiada"
    ],
    ctaLabel: "Ver demo"
  },
  showInHomeShowcase: true,
  pageMeta: {
    businessName: "Northforge Cloud",
    sector: "Software y automatización",
    styleVariant: "Plataforma SaaS B2B premium",
    tagline:
      "Automatiza ingresos, soporte y operaciones desde una sola capa de producto con aprobaciones, contexto y visibilidad real.",
    heroImage: coverImage,
    primaryCta: "Solicitar demo",
    secondaryCta: "Iniciar prueba",
    intro:
      "Una referencia SaaS diseñada para explicar producto, crear confianza y llevar a equipos B2B desde la comprensión hasta la solicitud de demo o prueba."
  }
};

export function getSaasAutomationDemoContent(locale: Locale): SaaSAutomationDemoContent {
  if (locale === "en") {
    return {
      hero: {
        eyebrow: "Automation Software For Revenue, Support & Ops",
        title: "Replace scattered AI experiments with one accountable automation system.",
        body:
          "Northforge connects your CRM, inbox, billing stack, and back-office workflows so teams route work, approve critical steps, and launch automations with real operational visibility.",
        primaryCta: "Request Demo",
        secondaryCta: "Start Trial",
        trustLogos: ["Astera Capital", "Helio Freight", "Northbank Energy", "Lattice Health"],
        stats: [
          { label: "Time to first live flow", value: "12 days" },
          { label: "Manual admin reduced", value: "32%" },
          { label: "Departments aligned", value: "4 teams" }
        ],
        trustPills: [
          "Human approvals for high-risk steps",
          "Full audit trail across every workflow",
          "No-code orchestration with API depth",
          "Localized rollout for RevOps, Support & Finance"
        ]
      },
      features: {
        eyebrow: "Product Clarity",
        title: "Built to explain what the system does, why teams trust it, and where the ROI shows up first.",
        body:
          "The page structure follows the buying questions B2B teams actually ask before they book a demo: product fit, governance, integrations, measurable outcomes, and rollout complexity.",
        items: [
          {
            eyebrow: "Unified Control",
            title: "One console for every automation path",
            body:
              "Operators can monitor playbooks, queues, approvals, and exceptions without jumping between disconnected tools."
          },
          {
            eyebrow: "Operational Trust",
            title: "Human checkpoints where risk is highest",
            body:
              "Approvals, escalation thresholds, and account ownership keep automation accountable instead of opaque."
          },
          {
            eyebrow: "Faster Launches",
            title: "Deploy flows without rebuilding your stack",
            body:
              "Northforge sits across CRM, support, finance, and internal systems to automate next steps using the tools teams already run."
          },
          {
            eyebrow: "Sales Readiness",
            title: "Qualify, route, and enrich inbound work",
            body:
              "Commercial teams can score opportunities, assign owners, and trigger follow-up sequences from one operating layer."
          },
          {
            eyebrow: "Service Velocity",
            title: "Keep support queues moving with context",
            body:
              "Customer operations teams resolve tickets faster with summaries, intent detection, and guided escalation."
          },
          {
            eyebrow: "Finance Discipline",
            title: "Automate controls without losing oversight",
            body:
              "Invoice review, renewal checks, and payment exceptions stay visible with audit-ready status and ownership."
          }
        ]
      },
      useCases: {
        eyebrow: "Use Cases",
        title: "Different teams. One operating layer.",
        body:
          "The tabs below map the same platform to three high-value functions, so the buyer sees exactly how the system fits their workflow instead of reading a generic feature list.",
        tabs: [
          {
            value: "revenue",
            label: "Revenue Operations",
            metric: "36% faster lead handoff",
            title: "Qualify pipeline, route opportunities, and keep next steps moving.",
            body:
              "Northforge scores inbound demand, enriches account context, assigns the right owner, and keeps approval logic visible before a deal reaches the wrong queue.",
            bullets: [
              "Lead qualification with ownership rules",
              "Routing by segment, territory, or product line",
              "Approvals for discounts, pilots, or legal review"
            ],
            stack: ["HubSpot", "Salesforce", "Slack", "Gmail"]
          },
          {
            value: "support",
            label: "Customer Operations",
            metric: "28% lower first-response backlog",
            title: "Triage support volume without losing tone or context.",
            body:
              "The system classifies intent, summarises history, and prepares recommended next steps so support teams spend time solving issues instead of sorting them.",
            bullets: [
              "Ticket prioritisation with customer context",
              "Suggested next actions for agents",
              "Escalation logic for risky or high-value accounts"
            ],
            stack: ["Zendesk", "Intercom", "Linear", "Slack"]
          },
          {
            value: "finance",
            label: "Finance Controls",
            metric: "22% less renewal admin",
            title: "Automate checks, approvals, and exceptions across revenue operations.",
            body:
              "Finance teams can automate subscription reviews, overdue follow-up, and payment exceptions while keeping an approval trail that leadership can actually inspect.",
            bullets: [
              "Renewal and invoice review playbooks",
              "Payment exception routing with approvals",
              "Shared visibility for finance and account teams"
            ],
            stack: ["Stripe", "NetSuite", "Notion", "Slack"]
          }
        ]
      },
      workflow: {
        eyebrow: "Integrations & Workflow",
        title: "Automations stay explainable from trigger to approval to execution.",
        body:
          "Instead of selling vague AI capabilities, the workflow section shows how actions move across your stack, where humans step in, and what gets recorded back into source systems.",
        commandBar: "New enterprise lead routed. Finance approval required before pilot terms are sent.",
        steps: [
          {
            title: "Ingest",
            body:
              "Northforge receives activity from CRM, inbox, billing, and support channels in one decision layer.",
            meta: "CRM, support, billing, and internal ops"
          },
          {
            title: "Decide",
            body:
              "Rules and AI classification determine intent, priority, ownership, and whether the flow can proceed automatically.",
            meta: "Intent, priority, risk, and ownership"
          },
          {
            title: "Approve",
            body:
              "High-risk actions wait for a human checkpoint with full context before any irreversible step happens.",
            meta: "Approvals, escalation, and audit trail"
          },
          {
            title: "Execute",
            body:
              "Actions are written back into your source systems and the operator console records what happened next.",
            meta: "Bi-directional updates and live visibility"
          }
        ]
      },
      dashboard: {
        eyebrow: "Dashboard Preview",
        title: "A premium product surface that sells control, not just AI novelty.",
        body:
          "The preview combines queue visibility, playbook status, approvals, and operator context to make the product feel credible to modern B2B buyers.",
        commandCenterLabel: "Command center",
        commandCenterValue: "17 live flows / 3 approvals waiting",
        commandCenterStatus: "Ops • Live",
        liveLabel: "Live",
        metrics: [
          { label: "Automations Completed", value: "1,284", delta: "+18% this month" },
          { label: "Median Resolution Time", value: "14 min", delta: "-21% vs baseline" },
          { label: "Approval Queue", value: "03", delta: "All under SLA" }
        ],
        playbooksTitle: "Live playbooks",
        playbooks: [
          { title: "Enterprise lead routing", detail: "Scoring, owner assignment, and finance checkpoint." },
          { title: "Renewal risk watch", detail: "Usage drop detected. Customer ops follow-up prepared." },
          { title: "Invoice exception review", detail: "Threshold exceeded. Controller approval required." }
        ],
        approvalsTitle: "Waiting approvals",
        approvals: [
          { team: "Finance", flow: "Pilot terms for Northbank", status: "Needs review" },
          { team: "Support", flow: "Refund request over threshold", status: "Escalated" },
          { team: "RevOps", flow: "Territory override for Helio", status: "Ready" }
        ],
        activityTitle: "Recent activity",
        activity: [
          { title: "Playbook launched", detail: "Inbound enterprise workflow enabled for EMEA.", stamp: "2 min ago" },
          { title: "Approval completed", detail: "Finance approved pilot terms for Astera.", stamp: "11 min ago" },
          { title: "Queue cleared", detail: "High-priority support tickets back under SLA.", stamp: "24 min ago" }
        ]
      },
      roi: {
        eyebrow: "Benefits & ROI",
        title: "Measured against the work buyers want removed first.",
        body:
          "The ROI section stays concrete: less manual admin, faster response, better operational control, and a clearer path to scale the system across teams.",
        items: [
          {
            value: "32%",
            label: "Less manual admin",
            body: "Operators spend less time stitching data together and more time handling decisions that need judgement."
          },
          {
            value: "4x",
            label: "Clearer operational visibility",
            body: "Leadership can inspect queues, approvals, and automation status without waiting for separate reporting."
          },
          {
            value: "12 days",
            label: "To first live workflow",
            body: "The demo positions rollout as operationally realistic instead of a six-month transformation pitch."
          }
        ]
      },
      pricing: {
        eyebrow: "Pricing",
        title: "Packaged for product evaluation, rollout, and enterprise control.",
        body:
          "Plan structure keeps the CTA hierarchy clear: start with a guided trial, move to a team rollout, or contact sales for enterprise governance.",
        plans: [
          {
            name: "Starter",
            price: "€690",
            cadence: "/month",
            description: "Best for teams validating one operational workflow with fast setup and guided onboarding.",
            cta: "Start Trial",
            href: "#trial-start",
            features: [
              "1 live workflow",
              "2 core integrations",
              "Operator dashboard",
              "Email support"
            ]
          },
          {
            name: "Growth",
            price: "€1,950",
            cadence: "/month",
            description: "Built for multi-team rollout with approvals, analytics, and production-ready governance.",
            highlight: "Most requested",
            cta: "Request Demo",
            href: "#demo-request",
            features: [
              "5 live workflows",
              "Approvals and audit trail",
              "Shared analytics",
              "Priority onboarding"
            ]
          },
          {
            name: "Scale",
            price: "Custom",
            cadence: "",
            description: "Enterprise delivery for advanced governance, custom integrations, and operating model support.",
            cta: "Contact Sales",
            href: "/contact",
            features: [
              "Unlimited workflows",
              "Advanced permissions",
              "Custom integrations",
              "Dedicated success lead"
            ]
          }
        ],
        note:
          "Pricing is shown to improve qualification, but the conversion path still prioritises demo and trial over forcing a premature purchase decision."
      },
      testimonials: {
        eyebrow: "Proof",
        title: "Trust comes from operational clarity, not generic AI claims.",
        body:
          "Testimonials are written like B2B buying evidence: they speak to time saved, control gained, and how quickly teams could trust the rollout.",
        items: [
          {
            quote:
              "Northforge gave our RevOps and finance teams one shared view of what automation was doing and where approvals still mattered.",
            name: "Elena Ward",
            role: "VP Revenue Operations",
            company: "Astera Capital"
          },
          {
            quote:
              "The difference was not just speed. Our support team finally had a system that explained every next step instead of hiding logic in separate tools.",
            name: "Marcus Doyle",
            role: "Head of Customer Operations",
            company: "Helio Freight"
          },
          {
            quote:
              "We moved from fragmented automations to a controllable layer leadership could actually inspect before we expanded rollout.",
            name: "Priya Sethi",
            role: "Finance Systems Director",
            company: "Northbank Energy"
          }
        ]
      },
      faq: {
        eyebrow: "FAQ",
        title: "Handle rollout, governance, and product-fit objections before the form.",
        body:
          "The FAQ is written to reduce sales friction: it addresses integration effort, approval logic, pilot scope, and whether the product fits teams beyond RevOps.",
        items: [
          {
            question: "How long does an initial rollout usually take?",
            answer:
              "Most teams launch the first production workflow in around 10 to 14 days, depending on system access, approval logic, and the number of integrations involved."
          },
          {
            question: "Can we require human approval before sensitive actions?",
            answer:
              "Yes. Northforge supports approval checkpoints, escalation rules, and ownership logic so critical actions never run as an uncontrolled black box."
          },
          {
            question: "Does this only fit revenue teams?",
            answer:
              "No. The platform is intentionally positioned for revenue operations, customer operations, and finance controls because those teams share workflow and approval friction."
          },
          {
            question: "Do we need to replace our current stack?",
            answer:
              "No. The product is designed to sit across the tools your teams already use, so you can automate work without starting from a full replatforming project."
          },
          {
            question: "What happens after the demo or trial request?",
            answer:
              "We review your workflow, current tooling, and decision points first. From there we recommend the right trial scope or a structured demo around your real use case."
          }
        ]
      },
      forms: {
        eyebrow: "Demo Or Trial",
        title: "Two primary actions, each designed for a different buying stage.",
        body:
          "Teams comparing vendors can request a guided demo. Teams that already understand the fit can start a structured trial conversation without being forced through a generic contact route.",
        demoCard: {
          title: "Request Demo",
          body:
            "Best when you want to review workflow fit, integrations, approval logic, and rollout scope with a real operator conversation.",
          expectation:
            "We respond with a proposed slot, the right next step, or a short clarification request so the demo stays useful.",
          submitLabel: "Request Demo",
          successTitle: "Demo request sent"
        },
        trialCard: {
          title: "Start Trial",
          body:
            "Best when you already know the team, workflow, and outcome you want to validate first.",
          expectation:
            "Share the workflow you want to test and we will reply with the best trial path, expected setup, and the recommended first milestone.",
          messageLabel: "Workflow to test",
          messagePlaceholder:
            "Example: inbound enterprise lead routing, renewal risk follow-up, or invoice exception review.",
          submitLabel: "Start Trial",
          successTitle: "Trial request sent",
          subject: "Start trial for Northforge"
        }
      },
      finalCta: {
        eyebrow: "Next Step",
        title: "Book the demo if you need product clarity. Start the trial if the fit is already clear.",
        body:
          "The closing CTA keeps the page focused on the two main conversion paths instead of sending buyers into a generic contact dead end.",
        primaryCta: "Request Demo",
        secondaryCta: "Start Trial"
      }
    };
  }

  return {
    hero: {
      eyebrow: "Software de automatización para ingresos, soporte y operaciones",
      title: "Sustituye experimentos sueltos de IA por un sistema de automatización con control real.",
      body:
        "Northforge conecta CRM, correo, facturación y flujos internos para que los equipos enruten trabajo, aprueben pasos críticos y activen automatizaciones con visibilidad operativa de verdad.",
      primaryCta: "Solicitar demo",
      secondaryCta: "Iniciar prueba",
      trustLogos: ["Astera Capital", "Helio Freight", "Northbank Energy", "Lattice Health"],
      stats: [
        { label: "Hasta el primer flujo activo", value: "12 días" },
        { label: "Menos carga manual", value: "32%" },
        { label: "Áreas alineadas", value: "4 equipos" }
      ],
      trustPills: [
        "Aprobaciones humanas en los pasos sensibles",
        "Trazabilidad completa de cada flujo",
        "Orquestación visual con profundidad de API",
        "Despliegue preparado para ventas, soporte y finanzas"
      ]
    },
    features: {
      eyebrow: "Claridad de producto",
      title: "La demo está pensada para explicar qué hace el sistema, por qué genera confianza y dónde aparece el retorno primero.",
      body:
        "La estructura responde a las preguntas reales que hace un equipo B2B antes de pedir demo: encaje del producto, gobierno, integraciones, impacto medible y complejidad de puesta en marcha.",
      items: [
        {
          eyebrow: "Control unificado",
          title: "Una consola para cada ruta de automatización",
          body:
            "Operaciones puede revisar playbooks, colas, aprobaciones y excepciones sin saltar entre herramientas desconectadas."
        },
        {
          eyebrow: "Confianza operativa",
          title: "Puntos de control humano donde el riesgo es mayor",
          body:
            "Aprobaciones, umbrales de escalado y responsables visibles mantienen la automatización bajo criterio, no como una caja negra."
        },
        {
          eyebrow: "Despliegue más rápido",
          title: "Lanza flujos sin rehacer todo tu stack",
          body:
            "Northforge se coloca sobre CRM, soporte, finanzas y sistemas internos para automatizar siguientes pasos con las herramientas que ya usa el equipo."
        },
        {
          eyebrow: "Preparado para ventas",
          title: "Cualifica, enruta y enriquece trabajo de entrada",
          body:
            "Los equipos comerciales pueden puntuar oportunidades, asignar responsables y disparar seguimiento desde una sola capa operativa."
        },
        {
          eyebrow: "Velocidad de servicio",
          title: "Mueve soporte con contexto y menos fricción",
          body:
            "Atención al cliente resuelve más rápido con resúmenes, detección de intención y escalado guiado."
        },
        {
          eyebrow: "Disciplina financiera",
          title: "Automatiza controles sin perder supervisión",
          body:
            "Revisión de facturas, renovaciones y excepciones de pago quedan visibles con estados auditables y responsables claros."
        }
      ]
    },
    useCases: {
      eyebrow: "Casos de uso",
      title: "Equipos distintos. Una sola capa operativa.",
      body:
        "Las pestañas enseñan el mismo producto aplicado a tres funciones con impacto claro para que el comprador vea el encaje exacto, no una lista genérica de capacidades.",
      tabs: [
        {
          value: "revenue",
          label: "Operaciones comerciales",
          metric: "36% más rápido en el traspaso de leads",
          title: "Cualifica pipeline, enruta oportunidades y mantiene el siguiente paso bajo control.",
          body:
            "Northforge puntúa demanda entrante, añade contexto de cuenta, asigna responsable y deja visible la lógica de aprobación antes de que una oportunidad acabe en la cola equivocada.",
          bullets: [
            "Cualificación con reglas de propiedad",
            "Ruteo por segmento, territorio o línea de producto",
            "Aprobaciones para descuentos, pilotos o revisión legal"
          ],
          stack: ["HubSpot", "Salesforce", "Slack", "Gmail"]
        },
        {
          value: "support",
          label: "Operaciones de cliente",
          metric: "28% menos cola inicial",
          title: "Triage de soporte con más contexto y menos trabajo manual.",
          body:
            "El sistema clasifica intención, resume historial y prepara el siguiente paso recomendado para que soporte dedique tiempo a resolver, no a ordenar tickets.",
          bullets: [
            "Priorización de tickets con contexto de cuenta",
            "Siguientes acciones sugeridas para el agente",
            "Escalado para incidencias sensibles o clientes clave"
          ],
          stack: ["Zendesk", "Intercom", "Linear", "Slack"]
        },
        {
          value: "finance",
          label: "Controles financieros",
          metric: "22% menos carga en renovaciones",
          title: "Automatiza comprobaciones, aprobaciones y excepciones de cobro.",
          body:
            "Finanzas puede automatizar revisiones de suscripción, seguimiento de impagos y excepciones de facturación con una trazabilidad que dirección sí puede inspeccionar.",
          bullets: [
            "Playbooks para renovaciones y revisión de factura",
            "Ruteo de excepciones de pago con aprobación",
            "Visibilidad compartida entre finanzas y cuentas"
          ],
          stack: ["Stripe", "NetSuite", "Notion", "Slack"]
        }
      ]
    },
    workflow: {
      eyebrow: "Integraciones y flujo",
      title: "Las automatizaciones se entienden de principio a fin: disparador, aprobación y ejecución.",
      body:
        "En lugar de vender capacidades difusas de IA, este bloque enseña cómo se mueven las acciones por tu stack, dónde interviene una persona y qué queda registrado en los sistemas fuente.",
      commandBar: "Nuevo lead enterprise detectado. Hace falta validación de finanzas antes de enviar condiciones del piloto.",
      steps: [
        {
          title: "Entrada",
          body:
            "Northforge recibe actividad desde CRM, correo, facturación y soporte en una sola capa de decisión.",
          meta: "CRM, soporte, facturación y operativa interna"
        },
        {
          title: "Decisión",
          body:
            "Reglas y clasificación inteligente determinan intención, prioridad, responsable y si el flujo puede avanzar automáticamente.",
          meta: "Intención, prioridad, riesgo y ownership"
        },
        {
          title: "Aprobación",
          body:
            "Las acciones sensibles esperan un punto de control humano con contexto completo antes de ejecutar pasos irreversibles.",
          meta: "Aprobaciones, escalado y trazabilidad"
        },
        {
          title: "Ejecución",
          body:
            "Las acciones se escriben de vuelta en tus sistemas y la consola operativa registra qué ocurrió después.",
          meta: "Actualización bidireccional y visibilidad en tiempo real"
        }
      ]
    },
    dashboard: {
      eyebrow: "Vista de producto",
      title: "Una superficie premium que vende control operativo, no simple novedad tecnológica.",
      body:
        "La previsualización combina colas, estado de playbooks, aprobaciones y contexto del operador para que el producto se perciba creíble ante compradores B2B.",
        commandCenterLabel: "Centro de mando",
        commandCenterValue: "17 flujos activos / 3 aprobaciones pendientes",
        commandCenterStatus: "Operativa • En vivo",
        liveLabel: "Activo",
        metrics: [
        { label: "Automatizaciones completadas", value: "1.284", delta: "+18% este mes" },
        { label: "Resolución mediana", value: "14 min", delta: "-21% vs base" },
        { label: "Cola de aprobación", value: "03", delta: "Todo dentro de SLA" }
      ],
      playbooksTitle: "Playbooks activos",
      playbooks: [
        { title: "Ruteo de lead enterprise", detail: "Scoring, asignación y validación financiera." },
        { title: "Vigilancia de renovaciones", detail: "Caída de uso detectada. Seguimiento preparado." },
        { title: "Revisión de excepciones de factura", detail: "Umbral superado. Aprobación del controller." }
      ],
      approvalsTitle: "Aprobaciones pendientes",
      approvals: [
        { team: "Finanzas", flow: "Condiciones piloto para Northbank", status: "Revisar" },
        { team: "Soporte", flow: "Solicitud de reembolso fuera de umbral", status: "Escalado" },
        { team: "RevOps", flow: "Cambio de territorio para Helio", status: "Listo" }
      ],
      activityTitle: "Actividad reciente",
      activity: [
        { title: "Playbook activado", detail: "Workflow enterprise de entrada habilitado para EMEA.", stamp: "Hace 2 min" },
        { title: "Aprobación completada", detail: "Finanzas aprobó condiciones para Astera.", stamp: "Hace 11 min" },
        { title: "Cola estabilizada", detail: "Los tickets prioritarios vuelven a estar bajo SLA.", stamp: "Hace 24 min" }
      ]
    },
    roi: {
      eyebrow: "Beneficios y retorno",
      title: "Medido contra el trabajo que un comprador quiere quitarse primero.",
      body:
        "El bloque de ROI mantiene el discurso concreto: menos administración manual, mejor tiempo de respuesta, más control operativo y una base clara para escalar por equipos.",
      items: [
        {
          value: "32%",
          label: "Menos carga manual",
          body: "Operaciones dedica menos tiempo a unir contexto y más a decisiones que sí requieren criterio."
        },
        {
          value: "4x",
          label: "Más visibilidad operativa",
          body: "Dirección puede revisar colas, aprobaciones y estado de automatización sin esperar reporting paralelo."
        },
        {
          value: "12 días",
          label: "Hasta el primer flujo activo",
          body: "La demo posiciona el despliegue como algo realista y operativo, no como una promesa de transformación eterna."
        }
      ]
    },
    pricing: {
      eyebrow: "Planes",
      title: "Preparado para evaluación, despliegue por equipo y control enterprise.",
      body:
        "La estructura de planes mantiene la jerarquía de CTA clara: empezar con prueba guiada, pasar a despliegue real o hablar con ventas para gobierno avanzado.",
      plans: [
        {
          name: "Base",
          price: "690 €",
          cadence: "/mes",
          description: "Para validar un flujo operativo con puesta en marcha rápida y onboarding guiado.",
          cta: "Iniciar prueba",
          href: "#trial-start",
          features: [
            "1 flujo activo",
            "2 integraciones principales",
            "Panel de operador",
            "Soporte por email"
          ]
        },
        {
          name: "Crecimiento",
          price: "1.950 €",
          cadence: "/mes",
          description: "Pensado para despliegue multi-equipo con aprobaciones, analítica y gobierno operativo.",
          highlight: "El más solicitado",
          cta: "Solicitar demo",
          href: "#demo-request",
          features: [
            "5 flujos activos",
            "Aprobaciones y trazabilidad",
            "Analítica compartida",
            "Onboarding prioritario"
          ]
        },
        {
          name: "Corporativo",
          price: "A medida",
          cadence: "",
          description: "Entrega enterprise con permisos avanzados, integraciones custom y acompañamiento operativo.",
          cta: "Contactar ventas",
          href: "/contact",
          features: [
            "Flujos ilimitados",
            "Permisos avanzados",
            "Integraciones custom",
            "Success lead dedicado"
          ]
        }
      ],
      note:
        "El pricing ayuda a cualificar sin empujar una compra prematura. La página sigue priorizando demo y prueba como acciones principales."
    },
    testimonials: {
      eyebrow: "Prueba",
      title: "La confianza se gana con claridad operativa, no con promesas vacías de IA.",
      body:
        "Los testimonios están redactados como evidencia de compra B2B: hablan de tiempo ahorrado, control ganado y velocidad para confiar en el despliegue.",
      items: [
        {
          quote:
            "Northforge nos dio una sola vista para RevOps y finanzas sobre qué estaba haciendo la automatización y dónde seguía siendo necesaria una aprobación humana.",
          name: "Elena Ward",
          role: "VP Revenue Operations",
          company: "Astera Capital"
        },
        {
          quote:
            "La diferencia no fue solo velocidad. Soporte por fin tuvo un sistema que explicaba cada siguiente paso en lugar de esconder lógica en herramientas separadas.",
          name: "Marcus Doyle",
          role: "Head of Customer Operations",
          company: "Helio Freight"
        },
        {
          quote:
            "Pasamos de automatizaciones fragmentadas a una capa controlable que dirección sí podía revisar antes de ampliar el alcance.",
          name: "Priya Sethi",
          role: "Finance Systems Director",
          company: "Northbank Energy"
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Resuelve dudas de despliegue, gobierno y encaje antes del formulario.",
      body:
        "La FAQ está escrita para reducir fricción comercial: responde sobre integraciones, aprobaciones, alcance del piloto y si el producto encaja más allá de operaciones comerciales.",
      items: [
        {
          question: "¿Cuánto tarda la primera puesta en marcha?",
          answer:
            "La mayoría de equipos activa el primer flujo en unos 10 a 14 días, según accesos, lógica de aprobación y número de integraciones implicadas."
        },
        {
          question: "¿Podemos exigir aprobación humana antes de acciones sensibles?",
          answer:
            "Sí. Northforge permite checkpoints de aprobación, reglas de escalado y ownership visible para que ninguna acción crítica funcione como una caja negra."
        },
        {
          question: "¿Esto solo sirve para equipos de ventas?",
          answer:
            "No. La página posiciona el producto para operaciones comerciales, operaciones de cliente y controles financieros porque comparten fricción de flujo y aprobación."
        },
        {
          question: "¿Hace falta sustituir nuestras herramientas actuales?",
          answer:
            "No. El producto está planteado para trabajar sobre el stack existente y automatizar trabajo sin obligarte a un cambio total de plataforma."
        },
        {
          question: "¿Qué pasa después de pedir demo o prueba?",
          answer:
            "Primero revisamos flujo, herramientas y puntos de decisión. A partir de ahí proponemos el alcance de prueba correcto o una demo guiada sobre un caso real."
        }
      ]
    },
    forms: {
      eyebrow: "Demo o prueba",
      title: "Dos acciones principales, cada una pensada para un momento distinto de compra.",
      body:
        "Los equipos que están comparando soluciones pueden pedir una demo guiada. Los que ya tienen claro el encaje pueden iniciar la conversación de prueba sin pasar por un contacto genérico.",
      demoCard: {
        title: "Solicitar demo",
        body:
          "La mejor vía si quieres revisar encaje del flujo, integraciones, lógica de aprobación y alcance de despliegue con una conversación real.",
        expectation:
          "Respondemos con propuesta de franja, siguiente paso útil o una breve aclaración para que la demo salga enfocada.",
        submitLabel: "Solicitar demo",
        successTitle: "Solicitud de demo enviada"
      },
      trialCard: {
        title: "Iniciar prueba",
        body:
          "La mejor vía si ya sabes qué equipo, flujo y resultado quieres validar primero.",
        expectation:
          "Cuéntanos el flujo que quieres probar y te responderemos con la mejor ruta de prueba, la preparación necesaria y el primer hito recomendado.",
        messageLabel: "Flujo a validar",
        messagePlaceholder:
          "Ejemplo: ruteo de leads enterprise, seguimiento de renovaciones en riesgo o revisión de excepciones de factura.",
        submitLabel: "Iniciar prueba",
        successTitle: "Solicitud de prueba enviada",
        subject: "Iniciar prueba con Northforge"
      }
    },
    finalCta: {
      eyebrow: "Siguiente paso",
      title: "Pide demo si necesitas claridad de producto. Inicia prueba si el encaje ya está claro.",
      body:
        "El cierre mantiene el foco en las dos rutas principales de conversión y evita mandar al comprador a un contacto genérico sin contexto.",
      primaryCta: "Solicitar demo",
      secondaryCta: "Iniciar prueba"
    }
  };
}
