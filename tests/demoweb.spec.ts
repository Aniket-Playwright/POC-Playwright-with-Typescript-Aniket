import { test, expect } from '@playwright/test';

const baseUrl = 'https://demowebshop.tricentis.com/';

function getRandomEmail() {
	const rand = Math.floor(Math.random() * 1000000);
	return `john${rand}@test.com`;
}

test('User registration, logout, and login flow', async ({ page }) => {
	// Step 1: Launch URL
	console.log('Launching Demo Web Shop');
	await page.goto(baseUrl);
	await page.screenshot({ path: 'screenshots/step1_home.png' });

	// Step 2: Navigate to Register
	console.log('Navigating to Register page');
	await page.click('a[href="/register"]');
	await expect(page).toHaveURL(/.*register/);
	await page.screenshot({ path: 'screenshots/step2_register.png' });

	// Step 3: Fill registration details
	console.log('Filling registration details');
	await page.check('input#gender-male');
	await page.fill('input#FirstName', 'John');
	await page.fill('input#LastName', 'Doe');
	const email = getRandomEmail();
	await page.fill('input#Email', email);
	await page.fill('input#Password', 'Password123');
	await page.fill('input#ConfirmPassword', 'Password123');
	await page.screenshot({ path: 'screenshots/step3_filled_form.png' });

	// Step 4: Click Register
	console.log('Submitting registration');
	await page.click('input#register-button');
	await expect(page.locator('.result')).toHaveText('Your registration completed');
	await page.screenshot({ path: 'screenshots/step4_registered.png' });

	// Step 5: Click Continue
	console.log('Clicking Continue after registration');
	await page.click('input.button-1.register-continue-button');
	await page.screenshot({ path: 'screenshots/step5_continue.png' });

	// Step 6: Log out
	console.log('Logging out');
	await page.click('a[href="/logout"]');
	await expect(page.locator('a[href="/login"]')).toBeVisible();
	await page.screenshot({ path: 'screenshots/step6_logged_out.png' });

	// Step 7: Login again
	console.log('Navigating to Login page');
	await page.click('a[href="/login"]');
	await expect(page).toHaveURL(/.*login/);
	await page.screenshot({ path: 'screenshots/step7_login_page.png' });

	console.log('Logging in with registered email');
	await page.fill('input#Email', email);
	await page.fill('input#Password', 'Password123');
	await page.click('input.button-1.login-button');
	await expect(page.locator('a[href="/logout"]')).toBeVisible();
	await page.screenshot({ path: 'screenshots/step8_logged_in.png' });
	console.log('User logged in successfully.');
});
