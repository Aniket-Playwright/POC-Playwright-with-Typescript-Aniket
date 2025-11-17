import { expect, Page } from "@playwright/test"; 
import { applocators, getLocator } from "../tests/locators/subscription.locator";

export class CartPage { 
  constructor(private page: Page) {}

  /**
   * @tag ViewCart
   * Opens the cart and verifies selected product is visible.
   */
  async viewCart() { 
    await getLocator(this.page, applocators.checkout.viewCartLink).click(); 
    
    const product = getLocator(this.page, applocators.checkout.productSelect).first();

    // Verify product is visible
    await expect(product).toBeVisible();
    console.log("Product is visible in the cart.");

    // Get product name text
    const productName = await product.textContent();
    console.log(`Product Name in Cart: ${productName?.trim()}`);
  }

  /**
   * @tag ProceedToCheckout
   * Navigates to checkout page from the cart.
   */
  async proceedToCheckout() { 
    await getLocator(this.page, applocators.checkout.checkoutLink).click(); 

    await this.page.screenshot({
      path: "screenshots/08-cart-page.png",
      fullPage: true,
    });
  }
}
