import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

const base = new URL(process.argv[2] ?? "http://127.0.0.1:4042").origin;
const portrait = { width: 320, height: 568 };
const landscape = { width: 568, height: 320 };

async function checkLayout(page, paths) {
  for (const path of paths) {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    if (path === "/projects") {
      const resume = page.getByRole("link", {
        name: /View PDF.*Resume Builder/,
      });
      assert.equal(await resume.getAttribute("href"), "/resume.pdf");
    }
    for (const viewport of [
      portrait,
      { width: 360, height: 640 },
      landscape,
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      const issues = await page.evaluate(() => {
        const failures = [];
        const panel = document.querySelector("[data-scroll-panel]");
        const bounds = panel.getBoundingClientRect();
        const header = document.querySelector("header");
        const bottom = document
          .querySelector('nav[aria-label="Dock"], footer')
          .getBoundingClientRect();
        if (
          bounds.top < header.getBoundingClientRect().bottom ||
          bounds.bottom > bottom.top ||
          bounds.height <= 0 ||
          bottom.bottom > innerHeight
        ) {
          failures.push("Panel or navigation clipped");
        }
        if (
          panel.scrollWidth > panel.clientWidth ||
          document.body.scrollWidth > innerWidth
        ) {
          failures.push("Horizontal overflow");
        }
        if (
          header.querySelector("button").getBoundingClientRect().right >
          header.lastElementChild.getBoundingClientRect().left
        ) {
          failures.push("Status controls overlap");
        }
        for (const tile of document.querySelectorAll("nav a, nav button")) {
          if (tile.offsetWidth < 44 || tile.offsetHeight < 44)
            failures.push(tile.getAttribute("aria-label"));
        }
        return failures;
      });
      assert.deepEqual(
        issues,
        [],
        path + " at " + viewport.width + "px: " + issues.join(", "),
      );
    }
    // Allow image requests triggered by the viewport changes to finish.
    await page.waitForLoadState("networkidle");
  }
}

async function checkLinkLoading(page) {
  const prefetched = new Set();
  const record = (request) => {
    if (request.headers()["next-router-prefetch"]) {
      prefetched.add(new URL(request.url()).pathname);
    }
  };
  page.on("request", record);
  await page.setViewportSize(portrait);
  await page.goto(base + "/", { waitUntil: "networkidle" });
  assert.equal(prefetched.size, 0, "Idle homepage fetched linked pages");

  const dock = page.getByRole("navigation", { name: "Dock" });
  await dock.getByRole("link", { name: "Professional experience" }).tap();
  await page
    .getByRole("heading", { name: "Professional Experience" })
    .waitFor();
  await page.waitForLoadState("networkidle");
  assert.equal(prefetched.size, 0, "Tap triggered duplicate prefetching");

  await page.goto(base + "/", { waitUntil: "networkidle" });
  const projects = dock.getByRole("link", { name: "Projects" });
  await Promise.all([
    page.waitForRequest(
      (request) =>
        request.headers()["next-router-prefetch"] &&
        new URL(request.url()).pathname === "/projects",
    ),
    projects.hover(),
  ]);
  await page.waitForLoadState("networkidle");
  assert.deepEqual([...prefetched], ["/projects"]);
  page.off("request", record);
  await page.mouse.move(0, 0);
}

async function checkScrolling(page) {
  for (const [path, viewport] of [
    ["/projects/common-ground", portrait],
    ["/experiences/icracked", { width: 390, height: 844 }],
    [
      "/experiences/twilio-principal-software-engineer-2024",
      { width: 320, height: 641 },
    ],
  ]) {
    await page.setViewportSize(viewport);
    await page.goto(base + path);
    const panel = page.getByRole("region");
    // PageDown can span many frames. Rotate only after its last scroll event.
    await panel.evaluate((el) => {
      el.addEventListener("scroll", () => {
        window.lastPanelScroll = performance.now();
      });
    });
    await panel.press("PageDown");
    await page.waitForFunction(() => {
      const el = document.querySelector("[data-scroll-panel]");
      return (
        el.scrollTop > 0 && performance.now() - window.lastPanelScroll >= 150
      );
    });
    assert(
      await panel.evaluate((el) => {
        const header = el.querySelector(".detail-header");
        const pinned = getComputedStyle(header).position === "sticky";
        return (
          el.scrollTop <= el.clientHeight - (pinned ? header.offsetHeight : 0)
        );
      }),
      path + " skipped content on PageDown",
    );
    await page.setViewportSize(landscape);
    assert(
      await panel.evaluate((element) => element.scrollTop > 0),
      path + " lost scroll position",
    );
    await page.getByRole("button", { name: "Scroll to top" }).click();
    await page.waitForFunction(
      () => document.querySelector("[data-scroll-panel]").scrollTop === 0,
    );
    await page.waitForLoadState("networkidle");
  }
}

async function checkResume(page) {
  await page.goto(base + "/");
  const trigger = page.getByRole("button", { name: "View résumé" });
  const dialog = page.getByRole("dialog");
  await trigger.press("Enter");
  await dialog.waitFor();
  assert(
    await dialog.evaluate(
      (el) => el.matches(":modal") && el.contains(document.activeElement),
    ),
  );
  assert.equal(
    await dialog.locator("a[download]").getAttribute("href"),
    "/resume.pdf",
  );
  assert(
    await dialog.evaluate((el) =>
      el.contains(document.elementFromPoint(innerWidth / 2, 24)),
    ),
  );
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  assert(await trigger.evaluate((el) => el === document.activeElement));
  await trigger.click();
  await dialog.click({ position: { x: 4, y: 4 } });
  await dialog.waitFor({ state: "detached" });
  await page.waitForLoadState("networkidle");
}

async function checkClipboard(page) {
  await page.setViewportSize(portrait);
  await page.goto(base + "/contacts");
  const email = page.getByRole("button", { name: /copy email/i });
  const phone = page.getByRole("button", { name: /copy phone/i });
  const panelHeight = () =>
    page.getByRole("region").evaluate((el) => el.scrollHeight);
  await page.evaluate(() => document.fonts.ready);
  const initialHeight = await panelHeight();
  // Stub the browser API so checks never change the system clipboard.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
  });
  const fallback = page.getByRole("textbox", { name: /for manual copying/ });
  for (const button of [email, phone]) {
    await button.click();
    await page
      .getByRole("status")
      .filter({ hasText: "Couldn’t copy" })
      .waitFor();
    for (const action of ["tap", "click"]) {
      await fallback[action]();
      await page.evaluate(() => new Promise(requestAnimationFrame));
      assert(
        await fallback.evaluate(
          (el) =>
            el.value.length > 0 &&
            el.selectionStart === 0 &&
            el.selectionEnd === el.value.length,
        ),
        "Manual copy must select the entire value on " + action,
      );
    }
  }
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText(text) {
          if (text.includes("@"))
            return new Promise((_, reject) => {
              window.rejectWrite = reject;
            });
          return Promise.resolve();
        },
      },
    });
  });
  await email.click();
  await phone.click();
  const success = page.getByRole("status").filter({ hasText: "Phone copied!" });
  await success.waitFor();
  assert.equal(await fallback.count(), 0);
  await page.evaluate(() =>
    window.rejectWrite(new DOMException("Denied", "NotAllowedError")),
  );
  await page.evaluate(() => new Promise(requestAnimationFrame));
  assert(
    await success.isVisible(),
    "Stale clipboard request replaced new feedback",
  );
  assert.equal(
    await panelHeight(),
    initialHeight,
    "Copy feedback shifted contact rows",
  );
  await success.waitFor({ state: "hidden" });
  assert.equal(
    await panelHeight(),
    initialHeight,
    "Clearing feedback shifted contact rows",
  );
}

async function run(engine, paths) {
  const browser = await engine.launch({
    args: engine === chromium ? ["--blink-settings=defaultFontSize=20"] : [],
  });
  try {
    const context = await browser.newContext({
      reducedMotion: "reduce",
      hasTouch: true,
    });
    await context.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== base || url.pathname.startsWith("/_vercel/"))
        return route.fulfill({ body: "" });
      return route.continue();
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await checkLayout(page, paths);
    await checkLinkLoading(page);
    await checkScrolling(page);
    await checkResume(page);
    await checkClipboard(page);
    assert.deepEqual(errors, []);
    const noScript = await browser.newPage({ javaScriptEnabled: false });
    for (const section of ["projects", "experiences", "research"]) {
      const response = await noScript.goto(
        base + "/" + section + "/missing-test-id",
      );
      assert.equal(response.status(), 404);
      assert.match(await noScript.locator("body").innerText(), /404/);
      assert(await noScript.locator('a[href="/"]').isVisible());
    }
    console.log(
      engine.name() +
        " passed for " +
        paths.length +
        " pages and browser interactions",
    );
  } finally {
    await browser.close();
  }
}

const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const paths = Array.from(
  sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
  ([, url]) => new URL(url).pathname,
);
assert(paths.includes("/") && paths.includes("/contacts"));
await Promise.all([run(chromium, paths), run(webkit, paths)]);
