import { test, expect } from "@playwright/test";
import { applocators, getLocator } from "../locators/subscription.locator";
//import { testData } from "../data/testData";
import * as helper from "../utils/helper";
import { testData } from "../utils/Testdata";
import { ENV } from "../utils/env";

const randomEmail = helper.generateRandomEmail(testData.user.email);

test.describe("Subscription Flow", () => {

  test("User signup and Product validation", async ({ page }) => {

    // Step 1: User navigates to loginpage
    
    await test.step("Navigate to homepage and open Login page", async () => {
      await page.goto(`${ENV.BASE_URL}/account/login`);
      //await getLocator(page, applocators.navSignup).nth(1).click();
      await expect(
        getLocator(page, applocators.linkCreateAccount)
      ).toBeEnabled({timeout:5000});
      await getLocator(page, applocators.linkCreateAccount).click();
    });
      await page.waitForTimeout(6000)
    // Step 2: User signs up
    await test.step("Fill signup form and register", async () => {
      //await waitforLoadState("newtworkIdeal");
      // expect(page).toHaveURL(ENV.adminURL + "/account/register");
      await getLocator(page, applocators.fullNameInput).fill(
        testData.user.name
      );
      await getLocator(page, applocators.emailInput).fill(randomEmail);
      //await page.waitForTimeout(10000);
      await getLocator(page, applocators.passwordInput).fill(
        testData.user.password
      );

      await getLocator(page, applocators.signupButton).click();
      // Ensure the product link is visible
      const productLink = await getLocator(page, applocators.checkout.productLink);
      //await productLink.waitFor({ state: 'visible', timeout: 10000 }); // Wait for 5 seconds
      await productLink.first().click(); // Click the first element

      await page.waitForTimeout(2000);
      //await expect(page).toHaveURL("https://demo.evershop.io/"); // Assertion
      //await getLocator(page, applocators.checkout.productLink).first().click();
      await getLocator(page, applocators.checkout.sizeM).click();
      await page.waitForTimeout(2000);
      await getLocator(page, applocators.checkout.colorBlack).click();
      await page.waitForTimeout(2000);
      await getLocator(page, applocators.checkout.addToCartButton).click();
      await getLocator(page, applocators.checkout.viewCartLink).click();
      await getLocator(page, applocators.checkout.checkoutLink).click();
      await getLocator(page, applocators.checkout.fullNameInput).fill(testData.user.name);
      await getLocator(page, applocators.checkout.telephoneInput).fill(testData.user.phone);
      await getLocator(page, applocators.checkout.addressInput).fill(testData.user.address);
      await getLocator(page, applocators.checkout.cityInput).fill(testData.user.city);
      await applocators.checkout.countrySelect(page).selectOption(testData.user.country);
      await applocators.checkout.provinceSelect(page).selectOption(testData.user.province);
      await getLocator(page, applocators.checkout.postcodeInput).fill(testData.user.postcode);
      await getLocator(page, applocators.checkout.continueToPaymentButton).click();
      await getLocator(page, applocators.checkout.continueToPaymentButton).click();

        await page.mouse.click(0, 0);
        //await modal.waitFor({ state: "detached" });
        page.close();
    });
  });
});


