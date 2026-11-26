import { test, expect } from "@playwright/test";

for (const route of ["/","/about","/research","/projects","/publications","/team","/news","/partnerships","/training","/contact","/privacy"]) {
  test(`route ${route} renders`, async ({ page }) => {
    await page.setViewportSize({width:360,height:800});
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("h1")).toBeVisible();
  });
}
