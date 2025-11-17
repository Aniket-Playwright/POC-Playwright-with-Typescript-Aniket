/*

locators- identifies the elements on page
DOM -Documents object model
DOM - is an a API interface by browser

3.page.getByRole() to locate by explicit and implicit accessibility attributes.
2.page.getByText() to locate by text content.
4.page.getByLabel() to locate a form control by associated label's text.
5.page.getByPlaceholder() to locate an input by placeholder.
1.page.getByAltText() to locate an element, usually image, by its text alternative.

6.page.getByTitle() to locate an element by its title attribute.
7.page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured)

*/

import {test,expect,Locator} from "@playwright/test"

test ("Verify playwright Locators",async ({page})=>{

await page.goto("https://demo.nopcommerce.com/")

// 1 .page.getByAltText() identifies the images (and simolar elements) based on the alt attributes               //for using images
//      use this locator when your elements supports alt text such as img and area elements.

  const logo:Locator=page.getByAltText("nopCommerce demo store")
  await expect(logo).toBeVisible();

 // 2. page.getByText() to locate by text content.                                      //non intractive elements like only text
    // locate by visible text
    // use for this one to find non intractive element like div,span,p,etc
    // for intractive like button , a , input , etc use role locators

    await expect(page.getByText("Welcome to our store")).toBeVisible();     //full string
    await expect(page.getByText("Welcome to ")).toBeVisible();              //provided substring 

    // 3. page.getByRole() to locate by explicit and implicit accessibility attributes  (role is not an attributes)
    //like buttons, checkboxes, links, lists, headings, tables, etc.

    await page.getByRole("link", { name: 'Register'} ).click();
    await expect (page.getByRole("heading",{ name: 'Register'})).toBeVisible();     //we can also use getby text()

    //4.page.getByLabel() - form control by associated label's text
    //when to use : idel form fileds with visible lables.

    //page.getByLabel('First Name:').type("John");  //
    await page.getByLabel('First Name:').fill('John');
    await page.getByLabel('Last name:').fill('kenedy');
    await page.getByLabel('Email:').fill('abc@gmail.com');

    //5.page.getByPlaceholder()-  finf element with given placeholder text.

    await page.getByPlaceholder('Search store').fill('Apple Mackbook Pro');

})