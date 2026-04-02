const baseUrl = process.env.CHECK_BASE_URL?.trim() || "https://www.velnoriweb.com";
const webdriverUrl = process.env.SAFARI_WEBDRIVER_URL?.trim() || "http://127.0.0.1:4444";
const adminUser = process.env.CHECK_ADMIN_USER?.trim() || "codex-admin@velnoriweb.com";
const adminPassword = process.env.CHECK_ADMIN_PASSWORD?.trim() || "CodexAdmin123";
const clientEmail =
  process.env.CHECK_CLIENT_USER?.trim() || "ricardo1.crespilloromero@gmail.com";
const seed = Date.now();
const projectName = `Proyecto Safari ${String(seed).slice(-6)}`;

async function wd(method, path, body) {
  const response = await fetch(`${webdriverUrl}${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await response.json();
  if (!response.ok || data.value?.error) {
    throw new Error(data.value?.message || `WebDriver request failed for ${method} ${path}`);
  }
  return data.value;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function createSession() {
  const session = await wd("POST", "/session", {
    capabilities: { alwaysMatch: { browserName: "safari" } }
  });
  return session.sessionId;
}

async function goto(sessionId, url) {
  await wd("POST", `/session/${sessionId}/url`, { url });
  await sleep(1200);
}

async function find(sessionId, using, value) {
  return wd("POST", `/session/${sessionId}/element`, { using, value });
}

async function typeInto(sessionId, selector, text) {
  const element = await find(sessionId, "css selector", selector);
  await wd("POST", `/session/${sessionId}/element/${element["element-6066-11e4-a52e-4f735466cecf"]}/value`, {
    text,
    value: Array.from(text)
  });
}

async function click(sessionId, selector) {
  const element = await find(sessionId, "css selector", selector);
  await wd("POST", `/session/${sessionId}/execute/sync`, {
    script: "arguments[0].click();",
    args: [element]
  });
}

async function textOf(sessionId, selector) {
  const element = await find(sessionId, "css selector", selector);
  return wd("GET", `/session/${sessionId}/element/${element["element-6066-11e4-a52e-4f735466cecf"]}/text`);
}

async function getCurrentUrl(sessionId) {
  return wd("GET", `/session/${sessionId}/url`);
}

async function getTitle(sessionId) {
  return wd("GET", `/session/${sessionId}/title`);
}

async function executeScript(sessionId, script, args = []) {
  return wd("POST", `/session/${sessionId}/execute/sync`, { script, args });
}

async function main() {
  const sessionId = await createSession();

  try {
    await goto(sessionId, `${baseUrl}/admin/login`);
    await typeInto(sessionId, 'input[name="emailOrUsername"]', adminUser);
    await typeInto(sessionId, 'input[name="password"]', adminPassword);
    await click(sessionId, 'button[type="submit"]');
    await sleep(2500);

    console.log(
      JSON.stringify(
        {
          type: "adminLogin",
          currentUrl: await getCurrentUrl(sessionId),
          title: await getTitle(sessionId)
        },
        null,
        2
      )
    );

    await goto(sessionId, `${baseUrl}/admin/contratar`);
    console.log(
      JSON.stringify(
        {
          type: "contractPage",
          currentUrl: await getCurrentUrl(sessionId),
          title: await getTitle(sessionId)
        },
        null,
        2
      )
    );

    await typeInto(sessionId, 'input[name="name"]', "Ricardo Cliente");
    await typeInto(sessionId, 'input[name="email"]', clientEmail);
    await typeInto(sessionId, 'input[name="phone"]', "600123123");
    await typeInto(sessionId, 'input[name="companyName"]', "Cliente Prueba");
    await typeInto(sessionId, 'input[name="companyLegalName"]', "Cliente Prueba SL");
    await typeInto(sessionId, 'input[name="vatNumber"]', "12345678Z");
    await typeInto(
      sessionId,
      'textarea[name="billingAddress"]',
      "Calle Prueba 123, Madrid, Espana"
    );
    await typeInto(sessionId, 'input[name="projectName"]', projectName);
    await typeInto(sessionId, 'input[name="serviceType"]', "Web corporativa premium");
    await typeInto(sessionId, 'input[name="recurringPlan"]', "Sin plan");
    await typeInto(
      sessionId,
      'textarea[name="projectBrief"]',
      "Proyecto de prueba en produccion para validar el flujo completo de contratacion interna, portal y seguimiento."
    );
    await click(sessionId, 'input[name="privacyConsent"]');

    await click(sessionId, 'button[type="submit"]');
    await sleep(4000);

    let message = null;
    try {
      message = await textOf(sessionId, ".rounded-\\[20px\\]");
    } catch {}

    console.log(
      JSON.stringify(
        {
          type: "contractSubmit",
          currentUrl: await getCurrentUrl(sessionId),
          title: await getTitle(sessionId),
          message,
          projectName,
          clientEmail
        },
        null,
        2
      )
    );
  } finally {
    await wd("DELETE", `/session/${sessionId}`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
