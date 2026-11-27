import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://demo.automationtesting.in/FileUpload.html");

});
test("upload",async({page})=>
{
    const file=page.locator("#input-4");
    file.setInputFiles("D:\karthik kannan resume.pdf");
    await page.waitForTimeout(5000);
})