import { expect, Page } from "@playwright/test";
import { applocators, getLocator } from "../tests/locators/subscription.locator";

export class ProductPage {
  constructor(private page: Page) {}

  /**
   * @tag ProductSelection
   * Selects the first product from the product listing.
   */
  async selectProduct() {
    const product = getLocator(this.page, applocators.checkout.productLink).first();
    await this.page.waitForTimeout(2000);

    // Verify that the product is visible
    await product.waitFor({ state: "visible" });
    await expect(product).toBeVisible();

    // Screenshot before clicking on product
    await this.page.screenshot({ path: "screenshots/05-product-list.png", fullPage: true });

    await product.click();

    // Screenshot after clicking product
    await this.page.screenshot({ path: "screenshots/06-product-details-page.png", fullPage: true });

    await this.page.waitForTimeout(2000);
  }

  /**
   * @tag ProductConfiguration
   * Selects product size and color.
   */
  async configureProduct() {
    await this.page.waitForTimeout(2000);
    
    await getLocator(this.page, applocators.checkout.sizeM).click();
    console.log("Selected size: M");

    await getLocator(this.page, applocators.checkout.colorBlack).click();
    console.log("Selected color: Black");

    await this.page.waitForTimeout(2000);

    // Screenshot after selecting product options
    await this.page.screenshot({ path: "screenshots/07-product-configured.png", fullPage: true });
  }

  /**
   * @tag AddToCart
   * Adds product to cart and continues shopping.
   */
  async addToCart() {
    await getLocator(this.page, applocators.checkout.addToCartButton).click();

    // Screenshot after adding product to cart
    await this.page.screenshot({ path: "screenshots/07-product-added-to-cart.png", fullPage: true });

    await getLocator(this.page, applocators.checkout.ContinueShoppingLink).click();

    await getLocator(this.page, applocators.checkout.sizeL).click();
    console.log("Selected size: L");
    
    await getLocator(this.page, applocators.checkout.colorGreen).click();
    console.log("Selected color: Green");

    await getLocator(this.page, applocators.checkout.addToCartButton).click();
  }
}
