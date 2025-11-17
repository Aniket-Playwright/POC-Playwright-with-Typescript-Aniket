import { test, expect } from '@playwright/test';

const baseUrl = 'https://www.flipkart.com/';

test('Flipkart search, add to cart, and checkout flow', async ({ page, context }) => {
	// Step 1: Launch Flipkart homepage
	console.log('Launching Flipkart homepage');
	await page.goto(baseUrl);
	await page.screenshot({ path: 'screenshots/step1_home.png' });

	// Step 2: Close login popup if visible
	console.log('Closing login popup if visible');
	const closeBtn = page.locator('button._2KpZ6l._2doB4z');
	if (await closeBtn.isVisible()) {
		await closeBtn.click();
		await page.screenshot({ path: 'screenshots/step2_popup_closed.png' });
	}

	// Step 3: Search for "iPhone 15"
	console.log('Searching for iPhone 15');
	await page.fill('input[name="q"]', 'iPhone 15');
	await page.keyboard.press('Enter');
	await expect(page.locator('div._1YokD2 ._1AtVbE')).toBeVisible();
	await page.screenshot({ path: 'screenshots/step3_search_results.png' });

	// Step 4: Click on the first product result
	console.log('Clicking on the first product result');
	const firstProduct = page.locator('div._1YokD2 ._1AtVbE a').first();
	const [newPage] = await Promise.all([
		context.waitForEvent('page'),
		firstProduct.click()
	]);
	await newPage.waitForLoadState('domcontentloaded');
	await newPage.screenshot({ path: 'screenshots/step4_product_details.png' });

	// Step 5: Add the product to the cart
	console.log('Adding product to cart');
	const addToCartBtn = newPage.locator('button._2KpZ6l._2U9uOA._3v1-ww');
	await expect(addToCartBtn).toBeVisible();
	await addToCartBtn.click();
	await newPage.screenshot({ path: 'screenshots/step5_added_to_cart.png' });

	// Step 6: Go to the cart page and verify product
	console.log('Navigating to cart page');
	await newPage.click('a._3SkBxJ');
	await newPage.waitForLoadState('domcontentloaded');
	await newPage.screenshot({ path: 'screenshots/step6_cart_page.png' });
	await expect(newPage.locator('div._1AtVbE ._2Kn22P')).toBeVisible();

	// Step 7: Click on Place Order (checkout)
	console.log('Clicking Place Order');
	const placeOrderBtn = newPage.locator('button._2KpZ6l._1seccl._3A3g7T');
	await expect(placeOrderBtn).toBeVisible();
	await placeOrderBtn.click();
	await newPage.screenshot({ path: 'screenshots/step7_place_order.png' });

	// Step 8: Stop at login page
	console.log('Stopped at login page for checkout');
	await expect(newPage.locator('span._36KMOx')).toBeVisible();
	await newPage.screenshot({ path: 'screenshots/step8_login_page.png' });
});
