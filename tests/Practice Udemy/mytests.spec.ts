import {test,expect} from "@playwright/test";

test("Verify page title",async ({page})=>{                                      //verifying the page

    await page.goto("https://demo.evershop.io/account/register");        //im launching the page

    let title:string=await page.title();                                 //capturing the title and printing is optional
    console.log("Title:",title);

    await expect(page).toHaveTitle("My Shop");                           //assertatin

})