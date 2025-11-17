import { expect, Page } from "@playwright/test";
import { applocators, getLocator } from "../tests/locators/subscription.locator";

export class SignupPage {
  constructor(private page: Page) {}

  /**
   * @tag SignupPage
   * Registers a new user with name, email and password.
   */
  async register(name: string, email: string, password: string) {

    // Assertion: Verify all fields are visible
    await expect(getLocator(this.page, applocators.fullNameInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.emailInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.passwordInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.signupButton)).toBeVisible();

    // Screenshot before entering data
    await this.page.screenshot({ path: "screenshots/03-signup-page-visible.png", fullPage: true });

    // Fill signup form
    await getLocator(this.page, applocators.fullNameInput).fill(name);
    await getLocator(this.page, applocators.emailInput).fill(email);
    await getLocator(this.page, applocators.passwordInput).fill(password);

    // Screenshot after filling details
    await this.page.screenshot({ path: "screenshots/04-signup-form-filled.png", fullPage: true });

    // Click signup button
    await getLocator(this.page, applocators.signupButton).click();

    //Assertion: Verify success message (Replace text with actual success message)
    await expect(this.page.getByText("Your Heading Here")).toBeVisible({ timeout: 4000 });

    // Screenshot after success
    await this.page.screenshot({ path: "screenshots/05-signup-success.png", fullPage: true });

    console.log(`Signup Successful for user: ${name} (${email})`);
  }
}
