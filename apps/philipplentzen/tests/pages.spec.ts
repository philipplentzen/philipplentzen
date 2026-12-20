import { expect, test } from "@playwright/test";

[
  { name: "index", path: "/" },
  { name: "projects", path: "/projects" },
  { name: "imprint", path: "/impressum" },
].forEach(({ name, path }) => {
  test(`${name} page`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
});

test("project page has its own title", async ({ page }) => {
  await page.goto("/projects/nox.ac");
  await expect(page).toHaveTitle(/nox\.ac/);
});

test("showcase links on a nested 404 page lead to project pages", async ({
  page,
}) => {
  // relative hrefs would resolve against /projects/ and point to /projects/projects/…
  await page.goto("/projects/does-not-exist");
  const showcaseLinks = page.locator('main a[href*="projects/"]');
  await expect(showcaseLinks.first()).toBeVisible();

  for (const href of await showcaseLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  )) {
    expect(href).toMatch(/^\/projects\//);
  }

  const firstHref = await showcaseLinks.first().getAttribute("href");
  const response = await page.goto(firstHref ?? "");
  expect(response?.status()).toBe(200);
});
