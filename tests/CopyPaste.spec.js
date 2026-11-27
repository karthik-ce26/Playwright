import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

});
test("Copy paste",async({page})=>
{
    const entername=page.getByPlaceholder("Enter your full name");
    await entername.fill("kkppp");
     await entername.click();

     //select & copy
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C");
    //switch to next field 
   //-- await page.keyboard.press("Tab");
    const chsid=page.getByPlaceholder("Enter Rediffmail ID");
    await chsid.click();
   await page.keyboard.press("Control+V");
    await page.waitForTimeout(5000);
});