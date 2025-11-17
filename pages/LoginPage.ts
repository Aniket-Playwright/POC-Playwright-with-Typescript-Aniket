import { Page, expect } from "@playwright/test";
import { applocators, getLocator } from "../tests/locators/subscription.locator";

export class LoginPage {
  constructor(private page: Page) {}

  /*
    @tag LoginPage
    Opens the login page and verifies its elements.
   */
  async open() {
    await this.page.goto(`https://demo.evershop.io/account/login`);

    // Assertion: Verify URL is correct
    await expect(this.page).toHaveURL(`https://demo.evershop.io/account/login`);

    // Assertion: Verify "Create Account" link is visible
    await expect(getLocator(this.page, applocators.linkCreateAccount)).toBeVisible();

    // Take screenshot
    await this.page.screenshot({ path: "screenshots/1-login-page-loaded.png", fullPage: true });
  }

  /*
   @tag SignupNavigation
   Navigates to the signup page from login.
   */
  async goToSignup() {
    await getLocator(this.page, applocators.linkCreateAccount).click();

    // Take screenshot after navigating to signup
    await this.page.screenshot({ path: "screenshots/2-navigate-to-signup.png", fullPage: true });

    await this.page.waitForTimeout(3000);
  }
}
