import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");

});
test("singleFile",async({page})=>
{
    const singlefile=page.locator("#singleFileInput");
    await singlefile.scrollIntoViewIfNeeded();
    await singlefile.setInputFiles("D:\ATS_Friendly_Technical_Resume.pdf");
    await page.waitForTimeout(2000);
    const check=page.locator('//*[@id="singleFileForm"]/button');
    await check.click();
    await page.waitForTimeout(3000);
});
test.only("multiplefileupload ",async({page})=>
{
    const mulfile=page.locator("#multipleFilesInput");
    await mulfile.setInputFiles(["D:\ATS_Friendly_Technical_Resume.pdf","D:\karthik kannan resume.pdf"]);
    await page.waitForTimeout(2000);
    page.locator('//*[@id="multipleFilesForm"]/button').click();
    await page.waitForTimeout(2000);
});