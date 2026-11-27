import{test,expect} from'@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});
test("drop down",async({page})=>
{
    let day=await page.locator('.day').selectOption("02");
    await page.waitForTimeout(3000);
    
    let daylist= page.locator('.day Option');
    console.log(daylist);

    console.log("selected value"+day.inputValue());

    let month =await page.locator('.dayday').selectOption({label:"FEB"});
    let monthlst= page.locator('.dayday Option');
    console.log(monthlst);

    console.log("selected mnth"+month.inputValue());

    let year= await page.locator('.year').selectOption({label:3});
    let yearlisyt= page.locator('.year Option');
    console.log(yearlisyt);

    console.log(year.inputValue());


});   