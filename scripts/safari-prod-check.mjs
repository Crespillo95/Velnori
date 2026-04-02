const baseUrl = process.env.CHECK_BASE_URL?.trim() || "https://www.velnoriweb.com";
const webdriverUrl = process.env.SAFARI_WEBDRIVER_URL?.trim() || "http://127.0.0.1:4444";
const adminUser = process.env.CHECK_ADMIN_USER?.trim() || "codex-admin@velnoriweb.com";
const adminPassword = process.env.CHECK_ADMIN_PASSWORD?.trim() || "CodexAdmin123";
const registerSeed = Date.now();
const managedClientUser =
  process.env.CHECK_CLIENT_USER?.trim() || `safari.qa.${registerSeed}@velnoriweb.com`;
const managedClientUsername =
  process.env.CHECK_REGISTER_USERNAME?.trim() || `safariqa${String(registerSeed).slice(-8)}`;
const managedClientPassword =
  process.env.CHECK_CLIENT_PASSWORD?.trim() || "CodexClient123";
const checkMode = process.env.CHECK_MODE?.trim() || "full";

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
    throw new Error(data.value?.message || `WebDriver request failed for ${method} ${path}`);
  }

  return data.value;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getCurrentUrl(sessionId) {
  return wd("GET", `/session/${sessionId}/url`);
}

async function getTitle(sessionId) {
  return wd("GET", `/session/${sessionId}/title`);
}

async function goto(sessionId, url) {
  await wd("POST", `/session/${sessionId}/url`, { url });
  await sleep(1200);
}

async function find(sessionId, using, value) {
  return wd("POST", `/session/${sessionId}/element`, { using, value });
}

async function findAll(sessionId, using, value) {
  return wd("POST", `/session/${sessionId}/elements`, { using, value });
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
  await wd("POST", `/session/${sessionId}/element/${element["element-6066-11e4-a52e-4f735466cecf"]}/click`);
}

async function clickXPath(sessionId, selector) {
  const element = await find(sessionId, "xpath", selector);
  await wd("POST", `/session/${sessionId}/execute/sync`, {
    script: "arguments[0].click();",
    args: [element]
  });
}

async function executeScript(sessionId, script, args = []) {
  return wd("POST", `/session/${sessionId}/execute/sync`, {
    script,
    args
  });
}

async function textOf(sessionId, selector) {
  const element = await find(sessionId, "css selector", selector);
  return wd("GET", `/session/${sessionId}/element/${element["element-6066-11e4-a52e-4f735466cecf"]}/text`);
}

async function publicCheck(sessionId, path) {
  await goto(sessionId, `${baseUrl}${path}`);
  const title = await getTitle(sessionId);
  const currentUrl = await getCurrentUrl(sessionId);
  console.log(JSON.stringify({ type: "public", path, title, currentUrl }, null, 2));
}

async function loginAdmin(sessionId) {
  await goto(sessionId, `${baseUrl}/admin/login`);
  await typeInto(sessionId, 'input[name="emailOrUsername"]', adminUser);
  await typeInto(sessionId, 'input[name="password"]', adminPassword);
  await click(sessionId, 'button[type="submit"]');
  await sleep(2500);

  const currentUrl = await getCurrentUrl(sessionId);
  let heading = null;
  let errorText = null;

  try {
    heading = await textOf(sessionId, "main h1");
  } catch {}

  try {
    errorText = await textOf(sessionId, ".text-red-600, [role='alert']");
  } catch {}

  console.log(JSON.stringify({ type: "adminLogin", currentUrl, heading, errorText }, null, 2));
}

async function logoutAdmin(sessionId) {
  await clickXPath(sessionId, '//button[contains(normalize-space(.), "Cerrar sesion")]');
  await sleep(2500);
  const currentUrl = await getCurrentUrl(sessionId);
  console.log(JSON.stringify({ type: "adminLogout", currentUrl }, null, 2));
}

async function loginClient(sessionId) {
  await goto(sessionId, `${baseUrl}/login`);
  await typeInto(sessionId, 'input[name="emailOrUsername"]', managedClientUser);
  await typeInto(sessionId, 'input[name="password"]', managedClientPassword);
  await click(sessionId, 'button[type="submit"]');
  await sleep(2500);

  const currentUrl = await getCurrentUrl(sessionId);
  let heading = null;
  let errorText = null;

  try {
    heading = await textOf(sessionId, "main h1");
  } catch {}

  try {
    errorText = await textOf(sessionId, ".text-red-600, [role='alert']");
  } catch {}

  console.log(JSON.stringify({ type: "clientLogin", currentUrl, heading, errorText }, null, 2));
}

async function createManagedClient(sessionId) {
  await goto(sessionId, `${baseUrl}/admin/users/new`);
  await sleep(1500);
  console.log(
    JSON.stringify(
      {
        type: "managedClientPage",
        currentUrl: await getCurrentUrl(sessionId),
        title: await getTitle(sessionId),
        bodyText: await textOf(sessionId, "body")
      },
      null,
      2
    )
  );
  await typeInto(sessionId, 'input[name="name"]', "Safari QA");
  await typeInto(sessionId, 'input[name="username"]', managedClientUsername);
  await typeInto(sessionId, 'input[name="email"]', managedClientUser);
  await typeInto(sessionId, 'input[name="companyName"]', "Safari QA Company");
  await typeInto(sessionId, 'input[name="password"]', managedClientPassword);
  await typeInto(sessionId, 'input[name="confirmPassword"]', managedClientPassword);
  const form = await find(sessionId, "css selector", "form");
  await executeScript(
    sessionId,
    `
      const form = arguments[0];
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.submit();
      }
    `,
    [form]
  );
  await sleep(3000);

  const currentUrl = await getCurrentUrl(sessionId);
  let heading = null;
  let errorText = null;

  try {
    heading = await textOf(sessionId, "main h1");
  } catch {}

  try {
    errorText = await textOf(sessionId, ".text-red-600, [role='alert']");
  } catch {}

  console.log(
    JSON.stringify(
      {
        type: "managedClientCreate",
        currentUrl,
        heading,
        errorText,
        managedClientUser,
        managedClientUsername
      },
      null,
      2
    )
  );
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

async function main() {
  if (checkMode === "client-only") {
    const clientSessionId = await createSession();

    try {
      await publicCheck(clientSessionId, "/login");
      await loginClient(clientSessionId);
      const currentUrl = await getCurrentUrl(clientSessionId);

      if (currentUrl === `${baseUrl}/portal`) {
        await publicCheck(clientSessionId, "/portal");
        await publicCheck(clientSessionId, "/portal/account");
        await publicCheck(clientSessionId, "/portal/project");
        await publicCheck(clientSessionId, "/portal/billing");
        await publicCheck(clientSessionId, "/portal/files");
      }
    } finally {
      await wd("DELETE", `/session/${clientSessionId}`);
    }

    return;
  }

  const publicSessionId = await createSession();

  try {
    await publicCheck(publicSessionId, "/");
    await publicCheck(publicSessionId, "/login");
    await publicCheck(publicSessionId, "/register");
    await publicCheck(publicSessionId, "/admin/login");
    await publicCheck(publicSessionId, "/quote");
    await publicCheck(publicSessionId, "/book");
  } finally {
    await wd("DELETE", `/session/${publicSessionId}`);
  }

  const adminSessionId = await createSession();

  try {
    await loginAdmin(adminSessionId);
    if ((await getCurrentUrl(adminSessionId)) === `${baseUrl}/admin`) {
      await logoutAdmin(adminSessionId);
    }
    if ((await getCurrentUrl(adminSessionId)) === `${baseUrl}/admin/login`) {
      await goto(adminSessionId, `${baseUrl}/admin/login`);
      await typeInto(adminSessionId, 'input[name="emailOrUsername"]', adminUser);
      await typeInto(adminSessionId, 'input[name="password"]', adminPassword);
      await click(adminSessionId, 'button[type="submit"]');
      await sleep(2500);
    }
    await createManagedClient(adminSessionId);
  } finally {
    await wd("DELETE", `/session/${adminSessionId}`);
  }

  const clientSessionId = await createSession();

  try {
    await loginClient(clientSessionId);
  } finally {
    await wd("DELETE", `/session/${clientSessionId}`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
