import { Page } from "@playwright/test";

export const applocators = {
  fullNameInput: 'input[name="full_name"]',
  emailInput: 'input[name="email"]',
  passwordInput: 'input[name="password"]',
  signupButton: 'button[type="submit"]',
  errorMessage: '.form-error, .alert-danger', 
};

export function getLocator(page: Page, locator: string) {
  return page.locator(locator);
}
