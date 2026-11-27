import{test,expect} from 'playwright/test';
test("firstTest",async({page})=>
{
    console.log("first test");
    await page.goto("https://www.facebook.com");
    expect("hello lmr").toContain("lmr");

});
test("second test",async()=>
{
    console.log("second test");
});
