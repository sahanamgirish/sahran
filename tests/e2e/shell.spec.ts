import { expect, test, type Page } from "@playwright/test";

const EXPECTED_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

const CASE_STUDY_SLOT_HEADINGS = [
  "Project Overview",
  "Problem Statement",
  "Objectives",
  "Architecture",
  "Technologies",
  "Implementation",
  "Individual Contributions",
  "Challenges",
  "Outcomes",
  "Screenshots or Demonstrations",
  "Repository and Live Links",
] as const;

function trackBrowserErrors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  return { consoleErrors, pageErrors };
}

test.describe("SAHRAN M1 Shell E2E Smoke Tests", () => {
  test("homepage renders all nine sections, landmarks, fonts, and desktop navigation without errors", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackBrowserErrors(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/SAHRAN/);

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();

    const h1s = page.getByRole("heading", { level: 1 });
    await expect(h1s).toHaveCount(1);
    await expect(h1s.first()).toHaveText("SAHRAN");

    // Verify all nine sections exist and are visible.
    for (const section of EXPECTED_SECTIONS) {
      const el = page.locator(`#${section.id}`);
      await expect(el).toBeVisible();
    }

    // Verify desktop navigation links target the expected anchors.
    const desktopNav = page.getByRole("navigation", {
      name: "Primary navigation",
    });
    await expect(desktopNav).toBeVisible();

    for (const item of EXPECTED_SECTIONS) {
      const link = desktopNav.getByRole("link", {
        name: item.label,
        exact: true,
      });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", `/#${item.id}`);
    }

    // Verify skip-to-content link activates and focuses main landmark.
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();

    // Verify approved font families are applied on computed styles.
    const fonts = await page.evaluate(() => ({
      bodyFont: getComputedStyle(document.body).fontFamily,
      h1Font: getComputedStyle(document.querySelector("h1")!).fontFamily,
    }));
    expect(fonts.bodyFont.toLowerCase()).toContain("manrope");
    expect(fonts.h1Font.toLowerCase()).toContain("cormorant");

    // Verify no horizontal overflow at desktop width.
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("mobile navigation supports keyboard operation, Escape focus return, and link dismissal", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackBrowserErrors(page);
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: /navigation menu/i });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    // Open with keyboard.
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    const mobileNav = page.getByRole("navigation", {
      name: "Mobile primary navigation",
    });
    await expect(mobileNav).toBeVisible();

    const overflowWithDrawer = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowWithDrawer).toBe(false);

    // Escape closes drawer and returns focus to toggle.
    await page.keyboard.press("Escape");
    await expect(mobileNav).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();

    // Re-open and click a section link to close drawer and jump to section.
    await page.keyboard.press("Space");
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole("link", { name: /Projects/ }).click();
    await expect(mobileNav).toBeHidden();
    await expect(page).toHaveURL(/\/#projects$/);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("case-study route renders all 11 slots and returns cleanly to homepage projects", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackBrowserErrors(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.goto("/");
    await page.getByRole("link", { name: "Open Case-Study Shell" }).click();
    await expect(page).toHaveURL(/\/projects\/case-study-shell$/);

    const h1s = page.getByRole("heading", { level: 1 });
    await expect(h1s).toHaveCount(1);
    await expect(h1s.first()).toHaveText("Project Case-Study Shell");

    for (const slotTitle of CASE_STUDY_SLOT_HEADINGS) {
      await expect(
        page.getByRole("heading", { level: 2, name: slotTitle }),
      ).toBeVisible();
    }

    // Return to #projects section using visibility-aware locator (Cache Components preserves routes).
    await page.getByRole("link", { name: /Back to Projects/i }).first().click();
    await expect(page).toHaveURL(/\/#projects$/);
    await expect(
      page.getByRole("heading", { level: 2, name: "Projects" }),
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("unknown project slug displays the not-found interface and returns to archive", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackBrowserErrors(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.goto("/projects/unknown-slug");
    await expect(
      page.getByRole("heading", { level: 1, name: "Archive Record Not Found" }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
      "content",
      "noindex",
    );
    await page.getByRole("link", { name: "Return to Main Archive" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "SAHRAN" }),
    ).toBeVisible();

    const unexpectedErrors = consoleErrors.filter(
      (msg) => !msg.includes("status of 404"),
    );
    expect(unexpectedErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("no horizontal overflow across 375px, 768px, and 1280px viewports", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackBrowserErrors(page);
    const viewports = [
      { width: 375, height: 812 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);

      await page.goto("/");
      const homeOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(homeOverflow, `Homepage overflow at ${vp.width}px`).toBe(false);

      await page.goto("/projects/case-study-shell");
      const caseOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(caseOverflow, `Case study overflow at ${vp.width}px`).toBe(false);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("honors prefers-reduced-motion and visible focus indicators", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackBrowserErrors(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );
    expect(scrollBehavior).toBe("auto");

    // Tab to a visible interactive link on dark surface and verify focus-visible outline.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const darkOutlineStyle = await page.evaluate(() => {
      const el = document.activeElement;
      return el ? getComputedStyle(el).outlineStyle : "none";
    });
    expect(darkOutlineStyle).not.toBe("none");

    // Verify focus-visible outline on warm parchment surface via real keyboard Tab.
    await page.goto("/projects/case-study-shell");
    const topReturnLink = page.getByRole("link", {
      name: "Return to Main Archive",
    });
    await topReturnLink.focus();
    await page.keyboard.press("Tab");
    const parchmentLink = page.getByRole("link", {
      name: /Back to Projects Section/i,
    });
    await expect(parchmentLink).toBeFocused();
    const parchmentOutlineStyle = await parchmentLink.evaluate(
      (el) => getComputedStyle(el).outlineStyle,
    );
    expect(parchmentOutlineStyle).not.toBe("none");

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
