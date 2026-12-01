import { expect, test } from "@playwright/test";

test.describe("Walka o duszę — language", () => {
  test.use({ locale: "en-US" });

  test("starts in English for a non-Polish browser, switches to Polish and remembers it", async ({
    page,
  }) => {
    await page.goto("gry/walka-o-dusze");
    const tabs = page.getByRole("tablist");
    await expect(tabs.getByRole("tab", { name: "Duel" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Battle");

    await page.getByRole("radio", { name: "Polski" }).click();
    await expect(tabs.getByRole("tab", { name: "Pojedynek" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Walka");

    await page.reload();
    await expect(tabs.getByRole("tab", { name: "Pojedynek" })).toBeVisible();
  });
});
