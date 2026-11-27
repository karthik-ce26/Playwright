import{test,expect} from '@playwright/test';
test("mul-tab",async({browser})=>
{
    const context=await browser.newContext();
    const page1=await context.newPage();
    await page1.goto("https://www.google.com");

    let title=await page1.title();
    console.log(title);


    const page2=await context.newPage();
    await page2.goto("https://www.facebook.com");
    let title2=await page2.title();
    console.log(title2);
    await page2.waitForTimeout(5000);
});