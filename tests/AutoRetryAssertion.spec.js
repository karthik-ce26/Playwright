import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

});
test("title verify",async({page})=>
{
    await expect(page).toHaveTitle("Rediff Registratio");
});
test("url verify",async({page})=>
{
    await expect(page).toHaveURL("https://register.rediff.com/register/register.php?FormName=user_details");
}
);
test("name field is editable",async({page})=>
{
    await expect(page.getByPlaceholder("Enter your full name")).toBeEditable();

});
test("button enable and disable",async({page})=>
{
    await expect(page.locator("#Register")).toBeEnabled();
    

});
test("logo vible",async({page})=>
{
    await expect(page.getByAltText("Rediffmail")).toBeVisible();

});
test("checked or not",async({page})=>
{
    let malebtn= page.getByLabel("Male");
    await expect(malebtn).toBeChecked();
    

});
test.only("count checck",async({page})=>
{
    let list=page.locator(".day Option");
    await expect(list).toHaveCount(32);
    
});
