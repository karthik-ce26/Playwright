import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://vinothqaacademy.com/iframe/");

});
test("iframe",async({page})=>
{
    // const frame=page.frame("registeruser");
    // await frame.locator("#vfb-5").fill("jabavaan");
    // await page.waitForTimeout(5000);

    const sframe=page.frameLocator('//*[@id="main"]/div[2]/div[1]/div/div/div/div/div/div/iframe[1]');
    await sframe.locator("#nameInput").fill("suii");
    await page.waitForTimeout(5000);


});