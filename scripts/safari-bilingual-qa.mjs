const baseUrl = process.env.CHECK_BASE_URL?.trim() || "http://127.0.0.1:3125";
const webdriverUrl = process.env.SAFARI_WEBDRIVER_URL?.trim() || "http://127.0.0.1:4444";
const adminUser = process.env.CHECK_ADMIN_USER?.trim() || "codex-admin@velnori.local";
const adminPassword = process.env.CHECK_ADMIN_PASSWORD?.trim() || "CodexAdmin123";
const clientUser = process.env.CHECK_CLIENT_USER?.trim() || "portal-test-client@velnori.local";
const clientPassword = process.env.CHECK_CLIENT_PASSWORD?.trim() || "PortalTest123";
const seed = Date.now();

const localeRoutes = {
  es: {
    home: "/es",
    hire: "/es/contratar",
    catalog: "/es/catalogo",
    process: "/es/proceso",
    faq: "/es/faq",
    contact: "/es/contacto",
    quote: "/es/presupuesto",
    book: "/es/llamada",
    login: "/es/login",
    register: "/es/registro"
  },
  en: {
    home: "/en",
    hire: "/en/hire",
    catalog: "/en/catalog",
    process: "/en/process",
    faq: "/en/faq",
    contact: "/en/contact",
    quote: "/en/quote",
    book: "/en/book",
    login: "/en/login",
    register: "/en/register"
  }
};

async function wd(method, path, body) {
  const response = await fetch(`${webdriverUrl}${path}`, {
    method,
    headers: {
      "content-type": "application/json"
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json();

  if (!response.ok || data.value?.error) {
    throw new Error(data.value?.message || `WebDriver request failed: ${method} ${path}`);
  }

  return data.value;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function createSession() {
  const session = await wd("POST", "/session", {
    capabilities: {
      alwaysMatch: {
        browserName: "safari"
      }
    }
  });

  return session.sessionId;
}

async function destroySession(sessionId) {
  await wd("DELETE", `/session/${sessionId}`);
}

async function goto(sessionId, pathOrUrl) {
  const url = pathOrUrl.startsWith("http") ? pathOrUrl : `${baseUrl}${pathOrUrl}`;
  await wd("POST", `/session/${sessionId}/url`, { url });
  await sleep(1500);
}

async function back(sessionId) {
  await wd("POST", `/session/${sessionId}/back`);
  await sleep(1200);
}

async function getCurrentUrl(sessionId) {
  return wd("GET", `/session/${sessionId}/url`);
}

async function getTitle(sessionId) {
  return wd("GET", `/session/${sessionId}/title`);
}

async function find(sessionId, using, value) {
  return wd("POST", `/session/${sessionId}/element`, { using, value });
}

async function findAll(sessionId, using, value) {
  return wd("POST", `/session/${sessionId}/elements`, { using, value });
}

async function findWithRetry(sessionId, using, value, timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    try {
      return await find(sessionId, using, value);
    } catch {
      await sleep(250);
    }
  }

  throw new Error(`Element not found: ${using} ${value}`);
}

async function executeScript(sessionId, script, args = []) {
  return wd("POST", `/session/${sessionId}/execute/sync`, {
    script,
    args
  });
}

async function switchToFrame(sessionId, frameElement) {
  await wd("POST", `/session/${sessionId}/frame`, { id: frameElement });
  await sleep(300);
}

async function switchToTopFrame(sessionId) {
  await wd("POST", `/session/${sessionId}/frame`, { id: null });
  await sleep(300);
}

async function clickCss(sessionId, selector) {
  const element = await findWithRetry(sessionId, "css selector", selector);
  await executeScript(sessionId, "arguments[0].click();", [element]);
  await sleep(1200);
}

async function clickXPath(sessionId, selector) {
  const element = await findWithRetry(sessionId, "xpath", selector);
  await executeScript(sessionId, "arguments[0].click();", [element]);
  await sleep(1200);
}

async function clearAndType(sessionId, selector, text) {
  const element = await findWithRetry(sessionId, "css selector", selector);
  await executeScript(
    sessionId,
    `
      const input = arguments[0];
      input.focus();
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    `,
    [element]
  );
  await wd("POST", `/session/${sessionId}/element/${element["element-6066-11e4-a52e-4f735466cecf"]}/value`, {
    text,
    value: Array.from(text)
  });
  await sleep(150);
}

async function setChecked(sessionId, selector, checked = true) {
  const element = await findWithRetry(sessionId, "css selector", selector);
  await executeScript(
    sessionId,
    `
      const input = arguments[0];
      input.checked = ${checked ? "true" : "false"};
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    `,
    [element]
  );
  await sleep(150);
}

async function setSelectValue(sessionId, selector, value) {
  const element = await findWithRetry(sessionId, "css selector", selector);
  await executeScript(
    sessionId,
    `
      const select = arguments[0];
      const nextValue = arguments[1];
      select.value = nextValue;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    `,
    [element, value]
  );
  await sleep(200);
}

async function bodyText(sessionId) {
  return executeScript(sessionId, "return document.body ? document.body.innerText : '';");
}

async function waitForUrlContains(sessionId, expected, timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    const currentUrl = await getCurrentUrl(sessionId);

    if (currentUrl.includes(expected)) {
      return currentUrl;
    }

    await sleep(500);
  }

  throw new Error(`URL did not include ${expected}`);
}

async function waitForUrlMatch(sessionId, predicate, description, timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    const currentUrl = await getCurrentUrl(sessionId);

    if (predicate(currentUrl)) {
      return currentUrl;
    }

    await sleep(500);
  }

  throw new Error(`URL did not match ${description}`);
}

async function waitForBodyIncludes(sessionId, pattern, timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    const text = await bodyText(sessionId);

    if (text.includes(pattern)) {
      return text;
    }

    await sleep(500);
  }

  throw new Error(`Body did not include ${pattern}`);
}

async function waitForAnyBodyIncludes(sessionId, patterns, timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    const text = await bodyText(sessionId);
    const match = patterns.find((pattern) => text.includes(pattern));

    if (match) {
      return { match, text };
    }

    await sleep(500);
  }

  throw new Error(`Body did not include any of: ${patterns.join(" | ")}`);
}

async function ensureNoRuntimeError(sessionId, context) {
  const text = await bodyText(sessionId);
  const blockers = [
    "Internal Server Error",
    "Application error",
    "Functions cannot be passed directly to Client Components",
    "Attempted to call useLocale() from the server",
    "Cannot find module",
    "Unhandled Runtime Error"
  ];

  const blocker = blockers.find((item) => text.includes(item));

  if (blocker) {
    throw new Error(`${context}: ${blocker}`);
  }

  return text;
}

async function logStep(step, data = {}) {
  console.log(JSON.stringify({ step, ...data }, null, 2));
}

async function getFirstDemoHref(sessionId) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < 15000) {
    const href = await executeScript(
      sessionId,
      `
        const links = Array.from(document.querySelectorAll('a[href*="/demos/"]'));
        const match = links.find((link) => link.getAttribute("href") && !link.getAttribute("href").startsWith("http"));
        return match ? match.getAttribute("href") : null;
      `
    );

    if (href) {
      return href;
    }

    await sleep(300);
  }

  return null;
}

async function getVisibleInteractiveSnapshot(sessionId) {
  return executeScript(
    sessionId,
    `
      return Array.from(document.querySelectorAll('a[href], button')).map((node, index) => {
        const rect = node.getBoundingClientRect();
        const style = window.getComputedStyle(node);
        return {
          index,
          tag: node.tagName.toLowerCase(),
          text: (node.innerText || node.textContent || "").trim().replace(/\\s+/g, " "),
          href: node.getAttribute("href"),
          disabled: node.disabled === true || node.getAttribute("aria-disabled") === "true",
          visible: rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none"
        };
      }).filter((item) => item.visible && !item.disabled);
    `
  );
}

async function clickFirstMatchingInteractive(sessionId, predicate, context) {
  const interactives = await getVisibleInteractiveSnapshot(sessionId);
  const match = interactives.find(predicate);

  if (!match) {
    throw new Error(`${context}: no matching interactive element`);
  }

  await executeScript(
    sessionId,
    `
      const index = arguments[0];
      const nodes = Array.from(document.querySelectorAll('a[href], button'));
      nodes[index]?.click();
    `,
    [match.index]
  );
  await sleep(1200);

  return match;
}

async function testHome(sessionId, locale) {
  const routes = localeRoutes[locale];
  await goto(sessionId, routes.home);
  await ensureNoRuntimeError(sessionId, `${locale} home`);
  await logStep(`${locale}-home`, {
    title: await getTitle(sessionId),
    url: await getCurrentUrl(sessionId)
  });

  await clickCss(sessionId, '[data-cta="primary-next-step"]');
  await waitForUrlContains(sessionId, routes.quote);
  await ensureNoRuntimeError(sessionId, `${locale} home primary CTA -> quote`);

  await goto(sessionId, routes.home);

  await clickFirstMatchingInteractive(
    sessionId,
    (item) => item.href === (locale === "es" ? "/en" : "/es"),
    `${locale} home language switcher`
  );
  await waitForUrlContains(sessionId, locale === "es" ? "/en" : "/es");
  await ensureNoRuntimeError(sessionId, `${locale} language switch`);
}

async function testHire(sessionId, locale) {
  const routes = localeRoutes[locale];
  await goto(sessionId, routes.hire);
  await ensureNoRuntimeError(sessionId, `${locale} hire`);

  const planButtons = await executeScript(
    sessionId,
    `
      return Array.from(document.querySelectorAll('[data-plan]')).map((node) => node.getAttribute('data-plan'));
    `
  );

  for (const planSlug of planButtons.slice(0, 4)) {
    await goto(sessionId, routes.hire);
    await clickCss(sessionId, `[data-plan="${planSlug}"]`);
    await waitForUrlContains(sessionId, routes.quote);
    const currentUrl = await getCurrentUrl(sessionId);

    if (!currentUrl.includes(`plan=${planSlug}`)) {
      throw new Error(`${locale} hire: expected quote URL to include plan=${planSlug}`);
    }
  }

  await goto(sessionId, routes.hire);
  await clickFirstMatchingInteractive(
    sessionId,
    (item) => item.href === (locale === "es" ? "/en/hire" : "/es/contratar"),
    `${locale} hire language switcher`
  );
  await waitForUrlContains(sessionId, locale === "es" ? "/en/hire" : "/es/contratar");
  await ensureNoRuntimeError(sessionId, `${locale} hire language switch`);
}

async function submitQuote(sessionId, locale) {
  const routes = localeRoutes[locale];
  const email = `qa.quote.${locale}.${seed}@example.com`;

  await goto(sessionId, routes.quote);
  await ensureNoRuntimeError(sessionId, `${locale} quote`);

  await clearAndType(sessionId, 'input[name="name"]', locale === "es" ? "QA Presupuesto" : "QA Quote");
  await clearAndType(sessionId, 'input[name="email"]', email);
  await clearAndType(sessionId, 'input[name="phone"]', "+34600111222");
  await clearAndType(sessionId, 'input[name="company"]', "QA Studio");
  await clearAndType(sessionId, 'input[name="projectType"]', locale === "es" ? "Web corporativa premium" : "Premium business website");
  await clearAndType(sessionId, 'input[name="budgetRange"]', locale === "es" ? "3.000 € - 6.000 €" : "€3,000 - €6,000");
  await clearAndType(sessionId, 'input[name="timeline"]', locale === "es" ? "Este mes" : "This month");
  await clearAndType(sessionId, 'textarea[name="objectives"]', locale === "es" ? "Necesitamos validar el flujo bilingüe, formularios y propuesta comercial." : "We need to validate the bilingual flow, forms, and proposal handoff.");
  await clearAndType(sessionId, 'textarea[name="references"]', "https://example.com/reference");
  await setChecked(sessionId, 'input[name="privacyConsent"]');
  await clickXPath(sessionId, '//button[@type="submit"]');

  await waitForAnyBodyIncludes(sessionId, locale === "es"
    ? [
        "Briefing recibido",
        "Te responderemos por email",
        "Briefing recibido y guardado correctamente"
      ]
    : [
        "Brief received",
        "We will reply by email",
        "Your brief was received and saved correctly"
      ]);
  await ensureNoRuntimeError(sessionId, `${locale} quote submit`);
}

async function submitContact(sessionId, locale) {
  const routes = localeRoutes[locale];
  const email = `qa.contact.${locale}.${seed}@example.com`;

  await goto(sessionId, routes.contact);
  await ensureNoRuntimeError(sessionId, `${locale} contact`);

  await clearAndType(sessionId, 'input[name="name"]', locale === "es" ? "QA Contacto" : "QA Contact");
  await clearAndType(sessionId, 'input[name="email"]', email);
  await clearAndType(sessionId, 'input[name="phone"]', "+34600333444");
  await clearAndType(sessionId, 'input[name="subject"]', locale === "es" ? "Consulta bilingüe" : "Bilingual enquiry");
  await clearAndType(sessionId, 'textarea[name="message"]', locale === "es" ? "Mensaje de prueba para verificar CTA, formularios y respuesta de éxito." : "Test message to verify CTAs, forms, and success feedback.");
  await setChecked(sessionId, 'input[name="privacyConsent"]');
  await clickXPath(sessionId, '//button[@type="submit"]');

  await waitForAnyBodyIncludes(sessionId, locale === "es"
    ? [
        "Consulta enviada",
        "Mensaje enviado",
        "Mensaje recibido y guardado correctamente"
      ]
    : [
        "Enquiry sent",
        "Message sent",
        "Your message was received and saved correctly"
      ]);
  await ensureNoRuntimeError(sessionId, `${locale} contact submit`);
}

async function submitBook(sessionId, locale) {
  const routes = localeRoutes[locale];
  const email = `qa.book.${locale}.${seed}@example.com`;

  await goto(sessionId, routes.book);
  await ensureNoRuntimeError(sessionId, `${locale} book`);

  const pageText = await bodyText(sessionId);
  const hasBookingSlotSelect = pageText.includes(locale === "es" ? "Franja disponible" : "Available slot");

  await clearAndType(sessionId, 'input[name="name"]', locale === "es" ? "QA Llamada" : "QA Call");
  await clearAndType(sessionId, 'input[name="email"]', email);
  await clearAndType(sessionId, 'input[name="company"]', "QA Studio");
  await clearAndType(sessionId, 'input[name="timezone"]', "Europe/Madrid");

  if (hasBookingSlotSelect) {
    const slotValue = await executeScript(
      sessionId,
      `
        const select = document.querySelector('select[name="startsAt"]');
        return select && select.options.length > 1 ? select.options[1].value : null;
      `
    );

    if (!slotValue) {
      throw new Error(`${locale} booking: no selectable slot found`);
    }

    await setSelectValue(sessionId, 'select[name="startsAt"]', slotValue);
    await clearAndType(sessionId, 'textarea[name="notes"]', locale === "es" ? "Necesitamos revisar enfoque, alcance y siguiente paso." : "We need to review scope, direction, and the next step.");
  } else {
    await clearAndType(sessionId, 'textarea[name="availability"]', locale === "es" ? "Martes y jueves de 10:00 a 12:00." : "Tuesday and Thursday from 10:00 to 12:00.");
    await clearAndType(sessionId, 'textarea[name="notes"]', locale === "es" ? "Necesitamos revisar enfoque, alcance y siguiente paso." : "We need to review scope, direction, and the next step.");
  }

  await setChecked(sessionId, 'input[name="privacyConsent"]');
  await clickXPath(sessionId, '//button[@type="submit"]');

  const expectedMessages =
    locale === "es"
      ? hasBookingSlotSelect
        ? [
            "Solicitud registrada",
            "Solicitud recibida",
            "Solicitud recibida y guardada correctamente"
          ]
        : [
            "Solicitud de llamada enviada",
            "Solicitud recibida",
            "Solicitud recibida y guardada correctamente"
          ]
      : hasBookingSlotSelect
        ? [
            "Request recorded",
            "Request received",
            "Your request was received and saved correctly"
          ]
        : [
            "Call request sent",
            "Request received",
            "Your request was received and saved correctly"
          ];

  try {
    await waitForAnyBodyIncludes(sessionId, expectedMessages);
  } catch (error) {
    await logStep(`${locale}-book-submit-failed`, {
      url: await getCurrentUrl(sessionId),
      body: await bodyText(sessionId)
    });
    throw error;
  }

  await ensureNoRuntimeError(sessionId, `${locale} book submit`);
}

async function testCatalogAndDemo(sessionId, locale) {
  const routes = localeRoutes[locale];
  await goto(sessionId, routes.catalog);
  await ensureNoRuntimeError(sessionId, `${locale} catalog`);

  const demoHref = await getFirstDemoHref(sessionId);

  if (!demoHref) {
    await logStep(`${locale}-catalog-snapshot`, {
      url: await getCurrentUrl(sessionId),
      body: await bodyText(sessionId),
      interactives: (await getVisibleInteractiveSnapshot(sessionId)).slice(0, 20)
    });
    throw new Error(`${locale} catalog: no demo link found`);
  }

  await goto(sessionId, demoHref);
  await ensureNoRuntimeError(sessionId, `${locale} demo`);

  const clicked = [];
  const interactives = await getVisibleInteractiveSnapshot(sessionId);

  for (const item of interactives) {
    if (clicked.length >= 8) {
      break;
    }

    if (!item.text) {
      continue;
    }

    if (item.href && item.href.startsWith("http")) {
      continue;
    }

    if (!item.href && item.tag !== "button") {
      continue;
    }

    await executeScript(
      sessionId,
      `
        const index = arguments[0];
        const nodes = Array.from(document.querySelectorAll('a[href], button'));
        nodes[index]?.click();
      `,
      [item.index]
    );
    await sleep(900);
    await ensureNoRuntimeError(sessionId, `${locale} demo interactive ${item.text}`);
    clicked.push(item.text);
  }

  await logStep(`${locale}-demo-clicks`, { demoHref, clicked });
}

async function testLoginAndRegisterScreens(sessionId, locale) {
  const routes = localeRoutes[locale];
  await goto(sessionId, routes.login);
  await ensureNoRuntimeError(sessionId, `${locale} login screen`);

  await goto(sessionId, routes.register);
  await ensureNoRuntimeError(sessionId, `${locale} register screen`);

  const text = (await bodyText(sessionId)).toLowerCase();

  if (
    !(
      locale === "es"
        ? ["registro", "crear cuenta", "desactivado"].some((pattern) => text.includes(pattern))
        : ["register", "create account", "disabled"].some((pattern) => text.includes(pattern))
    )
  ) {
    throw new Error(`${locale} register screen: unexpected content`);
  }
}

async function testAdmin(sessionId) {
  await goto(sessionId, "/admin/login");
  await clearAndType(sessionId, 'input[name="emailOrUsername"]', adminUser);
  await clearAndType(sessionId, 'input[name="password"]', adminPassword);
  await clickXPath(sessionId, '//button[@type="submit"]');

  await waitForUrlMatch(
    sessionId,
    (url) => url.includes("/admin") && !url.includes("/admin/login"),
    "authenticated admin route"
  );
  await ensureNoRuntimeError(sessionId, "admin login");

  await goto(sessionId, "/admin/payments");
  await waitForUrlMatch(
    sessionId,
    (url) => url.includes("/admin/payments") && !url.includes("/admin/login"),
    "admin payments route"
  );
  await ensureNoRuntimeError(sessionId, "admin payments");
  await waitForAnyBodyIncludes(sessionId, ["Pagos", "Cobros"], 30000);

  await logStep("admin-payments", {
    title: await getTitle(sessionId),
    url: await getCurrentUrl(sessionId)
  });
}

async function fillStripeHostedCheckout(sessionId) {
  await waitForUrlContains(sessionId, "checkout.stripe.com", 20000);

  const topLevelInputs = await executeScript(
    sessionId,
    `
      return Array.from(document.querySelectorAll('input, select, button')).map((node) => ({
        tag: node.tagName.toLowerCase(),
        type: node.getAttribute('type'),
        name: node.getAttribute('name'),
        placeholder: node.getAttribute('placeholder'),
        autocomplete: node.getAttribute('autocomplete'),
        text: (node.innerText || node.textContent || '').trim()
      }));
    `
  );
  await logStep("stripe-checkout-top-level", { topLevelInputs });

  const iframeElements = await findAll(sessionId, "css selector", "iframe");
  const frameSummaries = [];

  for (let index = 0; index < iframeElements.length; index += 1) {
    const frame = iframeElements[index];

    try {
      await switchToFrame(sessionId, frame);
      const summary = await executeScript(
        sessionId,
        `
          return {
            title: document.title,
            text: document.body ? document.body.innerText : "",
            inputs: Array.from(document.querySelectorAll('input, select')).map((node) => ({
              name: node.getAttribute('name'),
              placeholder: node.getAttribute('placeholder'),
              autocomplete: node.getAttribute('autocomplete'),
              type: node.getAttribute('type')
            }))
          };
        `
      );
      frameSummaries.push({ index, ...summary });

      const hasCardNumber = summary.inputs.some(
        (input) =>
          input.autocomplete === "cc-number" ||
          (input.placeholder && /card number/i.test(input.placeholder))
      );
      const hasCardExpiry = summary.inputs.some(
        (input) =>
          input.autocomplete === "cc-exp" ||
          (input.placeholder && /MM \/ YY|expiry/i.test(input.placeholder))
      );
      const hasCardCvc = summary.inputs.some(
        (input) =>
          input.autocomplete === "cc-csc" ||
          (input.placeholder && /CVC|CVV|security code/i.test(input.placeholder))
      );

      if (hasCardNumber) {
        const selectors = [
          'input[autocomplete="cc-number"]',
          'input[placeholder*="Card number"]',
          'input[placeholder*="Número de tarjeta"]'
        ];

        for (const selector of selectors) {
          try {
            await clearAndType(sessionId, selector, "4242424242424242");
            break;
          } catch {}
        }
      }

      if (hasCardExpiry) {
        const selectors = [
          'input[autocomplete="cc-exp"]',
          'input[placeholder*="MM / YY"]',
          'input[placeholder*="Expiry"]'
        ];

        for (const selector of selectors) {
          try {
            await clearAndType(sessionId, selector, "1234");
            break;
          } catch {}
        }
      }

      if (hasCardCvc) {
        const selectors = [
          'input[autocomplete="cc-csc"]',
          'input[placeholder*="CVC"]',
          'input[placeholder*="CVV"]'
        ];

        for (const selector of selectors) {
          try {
            await clearAndType(sessionId, selector, "123");
            break;
          } catch {}
        }
      }
    } finally {
      await switchToTopFrame(sessionId);
    }
  }

  await logStep("stripe-checkout-frames", { frameSummaries });

  const payButtonXpaths = [
    '//button[contains(., "Pay")]',
    '//button[contains(., "Pagar")]',
    '//button[contains(., "Complete order")]',
    '//button[contains(., "Confirm")]'
  ];

  for (const selector of payButtonXpaths) {
    try {
      await clickXPath(sessionId, selector);
      return true;
    } catch {}
  }

  return false;
}

async function testClientPortalPayment(sessionId) {
  await goto(sessionId, localeRoutes.en.login);
  await clearAndType(sessionId, 'input[name="emailOrUsername"]', clientUser);
  await clearAndType(sessionId, 'input[name="password"]', clientPassword);
  await clickXPath(sessionId, '//button[@type="submit"]');

  await waitForUrlContains(sessionId, "/portal");
  await ensureNoRuntimeError(sessionId, "client login");

  await goto(sessionId, "/portal/project");
  await ensureNoRuntimeError(sessionId, "portal project");
  await waitForBodyIncludes(sessionId, "Pagar ahora");
  await clickXPath(sessionId, '//button[contains(., "Pagar ahora")]');

  await waitForUrlContains(sessionId, "checkout.stripe.com", 30000);
  await ensureNoRuntimeError(sessionId, "stripe checkout load");

  const submitted = await fillStripeHostedCheckout(sessionId);

  await logStep("stripe-checkout-submit-attempt", { submitted, url: await getCurrentUrl(sessionId) });
}

async function main() {
  const withSession = async (callback) => {
    const sessionId = await createSession();

    try {
      await callback(sessionId);
    } finally {
      await destroySession(sessionId);
    }
  };

  await withSession(async (sessionId) => {
    await testHome(sessionId, "es");
    await testHome(sessionId, "en");

    await testHire(sessionId, "es");
    await testHire(sessionId, "en");

    await submitQuote(sessionId, "es");
    await submitQuote(sessionId, "en");

    await submitContact(sessionId, "es");
    await submitContact(sessionId, "en");

    await submitBook(sessionId, "es");
    await submitBook(sessionId, "en");

    await testCatalogAndDemo(sessionId, "es");
    await testCatalogAndDemo(sessionId, "en");

    await testLoginAndRegisterScreens(sessionId, "es");
    await testLoginAndRegisterScreens(sessionId, "en");
  });

  await withSession(async (sessionId) => {
    await testAdmin(sessionId);
  });

  await withSession(async (sessionId) => {
    await testClientPortalPayment(sessionId);
  });

  await logStep("qa-finished", { status: "ok" });
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack ?? error.message : String(error));
  process.exitCode = 1;
});
