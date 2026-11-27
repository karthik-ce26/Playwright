import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{
    await page.goto("https://www.ebay.com/");
});
test("hover to electronics",async({page})=>
{
    let electronics=page.getByRole("link",{name:"Electronics"});
    await electronics.hover();
    await page.waitForTimeout(5000);
});