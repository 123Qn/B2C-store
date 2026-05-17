// history-screen.spec.ts

import { seed } from "@repo/db/seed";
import { expect, test } from "./fixtures";

test.describe("HISTORY SCREEN", () => {

  test.beforeAll(async () => {
    await seed();
  });

  test(
    "History Page",
    {
      tag: "@payment",
    },

    async ({ page }) => {

      await page.goto(
        "/PaymentSystem/history"
      );

      await expect(page)
        .toHaveURL(
          /history/,
        );

    },
  );

});