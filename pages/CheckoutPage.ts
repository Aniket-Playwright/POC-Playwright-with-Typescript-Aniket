import { Page, expect } from "@playwright/test";
import { applocators, getLocator } from "../tests/locators/subscription.locator";

export class CheckoutPage {
  constructor(private page: Page) {}

  /**
   * @tag CheckoutShipping
   * Fills out shipping details on the checkout page.
   */
  async fillShippingDetails(user: any) {

    await expect(this.page).toHaveURL(/checkout/i);

    // Check visibility of shipping input fields
    await expect(getLocator(this.page, applocators.checkout.fullNameInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.checkout.telephoneInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.checkout.addressInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.checkout.cityInput)).toBeVisible();
    await expect(getLocator(this.page, applocators.checkout.postcodeInput)).toBeVisible();
    
    // Screenshot before filling shipping details
    await this.page.screenshot({ path: "screenshots/09-checkout-page-before-filling.png", fullPage: true });

    // Fill shipping details
    await getLocator(this.page, applocators.checkout.fullNameInput).fill(user.name);
    await getLocator(this.page, applocators.checkout.telephoneInput).fill(user.phone);
    await getLocator(this.page, applocators.checkout.addressInput).fill(user.address);
    await getLocator(this.page, applocators.checkout.cityInput).fill(user.city);
    await applocators.checkout.countrySelect(this.page).selectOption(user.country);
    await applocators.checkout.provinceSelect(this.page).selectOption(user.province);
    await getLocator(this.page, applocators.checkout.postcodeInput).fill(user.postcode);

    console.log(`Shipping details entered:
      Name: ${user.name}
      Phone: ${user.phone}
      Address: ${user.address}
      City: ${user.city}
      Country: ${user.country}
      Province: ${user.province}
      Postcode: ${user.postcode}
    `);

    // Screenshot after filling details
    await this.page.screenshot({ path: "screenshots/10-shipping-details-filled.png", fullPage: true });

    console.log("Shipping form filled successfully!");
  }
}
