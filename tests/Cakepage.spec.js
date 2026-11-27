import{test,expect} from '@playwright/test';
test("cake hunt",async({page})=>
{
    await page.goto("https://www.cakehut.in/");
    await page.waitForTimeout(5000);
    await page.screenshot({path:"./Screenshot/cakefull.png",fullPage:true});
    const element=page.locator('//*[@id="main-menu"]/ul/li[1]/a/span[1]');
    await element.screenshot({path:"./Screenshot/ourcollection.png"});
})