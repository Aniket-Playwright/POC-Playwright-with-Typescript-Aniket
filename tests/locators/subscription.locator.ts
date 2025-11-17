import { Locator, Page } from "@playwright/test";

export type RoleLocator = {
  role: Parameters<Page["getByRole"]>[0];
  name?: string;
  exact?: boolean;
};

export const applocators = {
  // Navigation
  navSignup: ".self-center",

  // Signup
  linkCreateAccount: { role: "link", name: "Create an account" } as RoleLocator,
  fullNameInput: { role: "textbox" as const, name: "Full Name" } as RoleLocator,
  emailInput: { role: "textbox" as const, name: "Email" } as RoleLocator,
  passwordInput: { role: "textbox" as const, name: "Password" } as RoleLocator,
  signupButton: { role: "button" as const, name: "SIGN UP" } as RoleLocator,

  checkout: {
    productLink: { role: "link", name: "Nike react infinity run" } as RoleLocator,
    sizeM: { role: "link", name: "M", exact: true } as RoleLocator,
    colorBlack: { role: "link", name: "Black" } as RoleLocator,
    sizeL: { role: "link", name: "L", exact: true } as RoleLocator,
    colorGreen: { role: "link", name: "Green" } as RoleLocator,
    addToCartButton: { role: "button", name: "ADD TO CART" } as RoleLocator,
    viewCartLink: { role: "link", name: "VIEW CART (2)" } as RoleLocator,
    ContinueShoppingLink: { role: "link", name: "Continue Shopping" } as RoleLocator,
    checkoutLink: { role: "link", name: "CHECKOUT" } as RoleLocator,
    productSelect:{role:"link" , name:"Nike react infinity run flyknit"} as RoleLocator,

    // ✅ STEP 1: Add cart icon locator
    cartIcon: { role: "link", name: "Cart" } as RoleLocator,

    // Form fields
    fullNameInput: { role: "textbox", name: "Full name" } as RoleLocator,
    telephoneInput: { role: "textbox", name: "Telephone" } as RoleLocator,
    addressInput: { role: "textbox", name: "Address" } as RoleLocator,
    cityInput: { role: "textbox", name: "City" } as RoleLocator,
    postcodeInput: { role: "textbox", name: "Postcode" } as RoleLocator,
    countrySelect: (page: Page) => page.getByLabel("Country"),
    provinceSelect: (page: Page) => page.getByLabel("Province"),
    continueToPaymentButton: {
      role: "button",
      name: "Continue to payment",
    } as RoleLocator,
    shippingErrorMessage: (page: Page) =>
      page.getByText("We do not ship to this address"),
  },

  // ✅ STEP 2: Add cart product details locators
  cart: {
    productName: "//td[contains(@class,'product-name')]",
    productSize: "//span[contains(@class,'product-size')]",
    productColor: "//span[contains(@class,'product-color')]",
  },
};

export function getLocator(page: Page, locator: RoleLocator | string): Locator {
  if (typeof locator === "string") {
    return page.locator(locator);
  }
  const { role, name, exact } = locator;
  return page.getByRole(role, { name, exact });
}
