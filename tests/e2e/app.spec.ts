import { expect, test } from "@playwright/test";

test.describe("PromptCraft Studio Production E2E", () => {
  test("homepage renders core sections, search modal, theme toggle, and zero console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { level: 1, name: "Free AI Tools for Content Creators" })
    ).toBeVisible();

    // Verify canonical + reciprocal hreflang tags
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toHaveCount(1);

    // Verify default dark theme and toggle to light theme with persistence across reload
    await expect(page.locator("html")).toHaveClass(/dark/);
    const themeBtn = page.getByRole("button", { name: /Switch to light theme/i });
    await themeBtn.click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator("html")).not.toHaveClass(/dark/);

    // Global Command Search modal keyboard navigation
    await page.getByRole("button", { name: "Search tools" }).click();
    const dialog = page.getByRole("dialog", { name: /Search creator tools/i });
    await expect(dialog).toBeVisible();
    await dialog.getByPlaceholder(/Search tools/i).fill("Veo");
    await expect(dialog.getByText("Veo 3.1 Prompt Generator")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Google Flow & AI Prompt workspaces validate, load examples, generate, edit, and reset", async ({
    page,
  }) => {
    await page.goto("/tools/google-flow-prompt-generator");
    await expect(
      page.getByRole("heading", { level: 1, name: "Google Flow Prompt Generator" })
    ).toBeVisible();

    // Verify WebApplication JSON-LD contains no fake aggregateRating
    const ldJsonTexts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(ldJsonTexts.some((t) => t.includes('"WebApplication"'))).toBe(true);
    expect(ldJsonTexts.some((t) => t.includes("aggregateRating"))).toBe(false);

    // Required field validation on empty submit
    await page.getByRole("button", { name: "Generate" }).click();
    await expect(page.getByRole("alert")).toContainText(/required field/i);

    // Load Example & Edit toggle
    await page.getByRole("button", { name: "Load Example" }).click();
    const outputPre = page.locator("pre").first();
    await expect(outputPre).toContainText("Google Flow Prompt");

    await page.getByRole("button", { name: "Edit" }).click();
    const editor = page.getByLabel("Edit generated output");
    await expect(editor).toBeVisible();

    // Reset clears output
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(editor).toBeHidden();

    // Generate live via /api/generate
    await page.goto("/tools/ai-prompt-generator");
    await page.getByLabel(/Primary Goal/i).fill("Outline a 6-minute documentary on solar desalination");
    await page.getByRole("button", { name: "Generate" }).click();
    await expect(page.locator("pre").first()).toContainText("solar desalination");
  });

  test("Script-to-Video Studio breaks script into editable scenes and reorders/duplicates", async ({
    page,
  }) => {
    await page.goto("/tools/script-to-video-prompts");
    await page.getByRole("button", { name: "Load Example Script" }).click();

    await expect(page.getByText("Editable Scene Breakdown (3 scenes)")).toBeVisible();
    await page.getByRole("button", { name: "Duplicate scene 1" }).click();
    await expect(page.getByText("Editable Scene Breakdown (4 scenes)")).toBeVisible();

    await page.getByRole("button", { name: "Add Scene" }).click();
    await expect(page.getByText("Editable Scene Breakdown (5 scenes)")).toBeVisible();
  });

  test("Duration Calculator computes live English & Hindi runtime", async ({ page }) => {
    await page.goto("/tools/video-script-duration-calculator");
    const textarea = page.getByLabel(/Paste English, Hindi/i);
    await textarea.fill("सुबह के समय नदी किनारे एक शांत दृश्य दिखाई देता है।");
    await expect(page.getByText("Estimated Speaking Runtime")).toBeVisible();
    await expect(page.getByText(/Fits cleanly within the 60-second/i)).toBeVisible();
  });

  test("Hindi routes render lang=hi and localized tool workspace works", async ({
    page,
  }) => {
    await page.goto("/hi/tools/youtube-script-generator");
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);

    await page.getByRole("button", { name: "उदाहरण लोड करें" }).click();
    await expect(page.locator("pre").first()).toContainText("नैरेटर");
  });

  test("Contact form validates and submits cleanly", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel(/Your Name/i).fill("Ananya Verma");
    await page.getByLabel(/Email Address/i).fill("ananya@example.com");
    await page.getByLabel(/Subject/i).fill("Guide suggestion for Veo frames");
    await page
      .getByLabel(/Message/i)
      .fill("Please add more frame transition examples for coastal time-lapses.");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("status")).toContainText(/received/i);
  });

  test("Technical SEO & AdSense endpoints: sitemap.xml, robots.txt, ads.txt, and 404", async ({
    request,
    page,
  }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/tools/google-flow-prompt-generator");
    expect(sitemapXml).toContain("/hi/tools/youtube-script-generator");
    expect(sitemapXml).toContain("/guides/how-to-write-effective-google-flow-prompts");
    expect(sitemapXml).not.toContain("/tools/ai-video-generator");
    expect(sitemapXml).not.toContain("/search");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /api/");
    expect(robotsTxt).toContain("Disallow: /search");

    const adsRes = await request.get("/ads.txt");
    expect(adsRes.status()).toBe(200);
    const adsTxt = await adsRes.text();
    expect(adsTxt.trim()).toBe(
      "google.com, pub-3256696272897164, DIRECT, f08c47fec0942fa0"
    );

    const missingRes = await page.goto("/tools/ai-video-generator");
    expect(missingRes?.status()).toBe(404);
  });

  test("mobile viewport has no horizontal overflow on home and tool pages", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const url of ["/", "/tools/google-flow-prompt-generator", "/hi"]) {
      await page.goto(url);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(overflow).toBe(false);
    }
  });
});
