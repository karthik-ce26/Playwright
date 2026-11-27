import{test,expect} from '@playwright/test';
test("ss",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(5000);
    await page.screenshot({path:"./Screenshot/fullpage.png",fullPage:true});
    let search=page.getByPlaceholder("Search Amazon.in");
    await search.screenshot({path:"./Screenshot/search.png"});
});