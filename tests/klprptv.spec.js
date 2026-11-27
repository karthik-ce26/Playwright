import{test,expect} from'playwright/test';
test("titleVerify",async({page})=>
{
    await page.goto("https://keralaproperty.in/");
    const title=await page.title();
    console.log("title is "+title);
    await expect(page).toHaveTitle("Kerala Real Estate Website | Kerala Property");

});