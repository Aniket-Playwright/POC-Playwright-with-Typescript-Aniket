import { test } from "@playwright/test";
import { SignupPage } from "../pages/SignupPageNegativeSC";

test("Negative Signup Scenario - Invalid input data", async ({ page }) => {
  const signupPage = new SignupPage(page);
  await page.goto("https://demo.evershop.io/account/register");

  await signupPage.registerWithInvalidData();
});
