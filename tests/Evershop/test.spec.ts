import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  
  await page.getByRole('link', { name: 'Nike react infinity run' }).first().click();
  await page.getByRole('link', { name: 'M', exact: true }).click();
  await page.getByRole('link', { name: 'Black' }).click();
  await page.getByRole('button', { name: 'ADD TO CART' }).click();
  await page.getByRole('link', { name: 'VIEW CART (1)' }).click();
  await page.getByRole('link', { name: 'CHECKOUT' }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Aniket');
  await page.getByRole('textbox', { name: 'Telephone' }).fill('1258855251');
  await page.getByRole('textbox', { name: 'Address' }).fill('Pune');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('pune');
  await page.getByLabel('Country').selectOption('IN');
  await page.getByLabel('Province').selectOption('IN-MH');
  await page.getByRole('textbox', { name: 'Postcode' }).click();
  await page.getByRole('textbox', { name: 'Postcode' }).fill('411041');
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await page.getByRole('textbox', { name: 'Telephone' }).click();
  await page.getByRole('textbox', { name: 'Telephone' }).fill('123');
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await page.getByText('We do not ship to this address').click();
});
