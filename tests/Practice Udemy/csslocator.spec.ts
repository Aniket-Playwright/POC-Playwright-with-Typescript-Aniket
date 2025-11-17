/*
css (Cascading Style Sheets)

html+js+css

2 types of css locators:

1.absolute css
2.relateive css

tag with id                     tag#id or #id'
tag with class                      tag.class or .class
tag with any other attribute            tag[attribute=value] or [attribute=value]
tag with class and attribute tag.class  tag.class[attribute=value] or .class[attribute=value]

page.locator(css/xpath)

*/

import {test,expect,Locator} from "@playwright/test"

test ("Verify the css locators", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");

//1.tag#id

//const searchbox:Locator=page.locator("input#small-searchterms");
//await searchbox.fill("T-shirt");

//await expect(page.locator("input#small-searchterms")).toBeVisible();
//await page.locator("input#small-searchterms").fill("T-shirt");

//await page.waitForTimeout(5000);

//2.tag.class

//await page.locator("input.search-box-text").fill("T-shirt");

//3.tag[attribute=value]

//await page.locator("input[name=q]").fill("T-shirt")



//4.tag.class[attribute=value]
await page.locator("input.search-box-text[value='Search store']").fill("T-shirt")

await page.waitForTimeout(5000);

})
