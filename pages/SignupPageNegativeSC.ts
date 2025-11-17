import { expect, Page } from "@playwright/test";
import { applocators, getLocator } from "../tests/locators/subscriptionNegativeSC.locator";

export class SignupPage {
  constructor(private page: Page) {}

  //Negative scenario:
  //Attempt signup with invalid or missing details
  
  async registerWithInvalidData() {

    // Fill invalid data (empty name, invalid email, weak password)
    await getLocator(this.page, applocators.fullNameInput).fill("");
    await getLocator(this.page, applocators.emailInput).fill("invalidEmailFormat");
    await getLocator(this.page, applocators.passwordInput).fill("123");

    await getLocator(this.page, applocators.signupButton).click();

    // Expect error messages to appear
    const errorMessageLocator = getLocator(this.page, applocators.errorMessage);

    // Screenshot after error validation appears
    await this.page.screenshot({ path: "screenshots/06-signup-negative-error.png", fullPage: true });
  }
}
