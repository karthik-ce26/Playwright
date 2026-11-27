import{test,expect} from '@playwright/test';
// test.use({viewport:{width:100,height:720}});
test("max",async({page})=>{
    // console.log(await page.viewportSize().width);
    // console.log(await page.viewportSize().height);
    await page.goto("https://www.facebook.com"); 
});