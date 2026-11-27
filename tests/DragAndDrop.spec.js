import { test,expect } from "@playwright/test";
test.beforeEach(async({page})=>
{
    await page.goto("https://webdriveruniversity.com/Actions/index.html");

});
test("drag and drop",async({page})=>
{
    let drag=page.locator('//*[@id="draggable"]');
    let drop=page.locator('//*[@id="droppable"]/p');
    await drag.dragTo(drop);
     await page.waitForTimeout(5000);
})