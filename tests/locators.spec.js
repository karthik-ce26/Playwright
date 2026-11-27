 import{test,expect} from '@playwright/test';
 test("locators",async({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.waitForTimeout(3000)
    await page.locator("#login-button").click();
});