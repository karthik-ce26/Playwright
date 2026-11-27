import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
});
test("right click",async({page})=>{
    await page.locator('//*[@id="authentication"]/span').click({button:'right'});
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain("alert");
        await page.waitForTimeout(2000);
        await dialog.accept();


    });
    await page.locator('//*[@id="authentication"]/ul/li[1]').click();
});

test.only("dbclick",async({page})=>
{
     page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain("alert");
        page.waitForTimeout(2000);
        await dialog.accept();
    });
    let double=page.locator('//*[@id="authentication"]/button');
    await double.dblclick();
});