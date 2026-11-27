import{test,expect} from '@playwright/test';
test.beforeEach(async({page})=>
{
    await page.goto("https://demo.automationtesting.in/Alerts.html");
});
test("simple alret",async({page})=>
{
 page.on('dialog',async dialog=>
 {
    expect(dialog.type()).toContain("alert");
    console.log(dialog.message());
    expect(dialog.message()).toContain("I am an alert box!");
    await page.waitForTimeout(5000);
    await dialog.accept();
 }
 );
 await page.getByRole("button",{name:"click the button to display an alert box:"}).click();
});
 
test("confirmation",async({page})=>
{   
    await page.getByRole("link",{name:"Alert with OK & Cancel "}).click();
    page.on('dialog',async dialog=>
    {
        expect(dialog.type()).toContain("confirm");

        console.log(dialog.message());
        expect(dialog.message()).toContain("Press a Button");
        dialog.accept();

    }
    );
    await page.getByRole("button",{name:"click the button to display a confirm box "}).click();
});

test.only("prompt",async({page})=>
{
    let va="sabaash";
    await page.getByRole("link",{name:"Alert with Textbox "}).click();

    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain("prompt");
        expect(dialog.message()).toContain("Please enter your name");
        await dialog.accept(va);
        
        await expect(page.locator("#demo1")).toHaveText(`Hello ${va} How are you today`);


    });
    await page.getByRole("button",{name:"click the button to demonstrate the prompt box "}).click();
});

