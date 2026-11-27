import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});
test("shift key",async({page})=>
{
    const fullname= page.getByPlaceholder("Enter your full name");
    await fullname.fill("abin firose");

    await fullname.click();
    for(let i=0;i<=6;i++){
        await page.keyboard.press('Shift+ArrowLeft');
    }
  
    await page.keyboard.press('Control+C');
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(5000);

});