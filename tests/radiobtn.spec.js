import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});
test("raido btn",async({page})=>
{
    let fradiobtn=page.getByLabel("Female");
    let frcheck=await fradiobtn.isChecked();
    console.log(frcheck);
//using if//
    if(!frcheck)
    {
        console.log("not chekecked .checked now");
        await fradiobtn.check();

    }
    await page.waitForTimeout(3000);

    //using assertion//
    let newrc=await expect(fradiobtn).toBeChecked();
    
    await page.waitForTimeout(3000);

});