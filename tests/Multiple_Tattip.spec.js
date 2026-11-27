import{test,expect} from '@playwright/test';
test("multiple malarr",async({context})=>
{
    const tab1=await context.newPage();
    await tab1.goto("https://www.demo.guru99.com/popup.php");

    const [newPage]=await Promise.all([
        context.waitForEvent("page"),
        tab1.getByRole("link",{name:"Click Here"}).click()

        
    ]);
    await newPage.waitForLoadState();
    await newPage.locator('[name="emailid"]').fill("skibidi");
    await newPage.waitForTimeout(5000);
    await newPage.close();

    await tab1.bringToFront();
    await tab1.waitForTimeout(2000);
});