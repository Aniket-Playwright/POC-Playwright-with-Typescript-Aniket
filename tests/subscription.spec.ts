import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { SignupPage } from "../pages/SignupPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import * as helper from "../tests/utils/helper";
import { testData } from "../tests/utils/Testdata";
import { ENV } from "../tests/utils/env";

test.describe("Flow ", () => {

  test("User signup and checkout", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const randomEmail = helper.generateRandomEmail(testData.user.email);

    // Step 1: Navigate to Signup
    await loginPage.open();
    await loginPage.goToSignup();

    // Step 2: Register new user
    await signupPage.register(testData.user.name, randomEmail, testData.user.password);

    // Step 3: Add product to cart
    await productPage.selectProduct();
    await productPage.configureProduct();
    await productPage.addToCart();

    // Step 4: Checkout
    await cartPage.viewCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingDetails(testData.user);

  });
});


