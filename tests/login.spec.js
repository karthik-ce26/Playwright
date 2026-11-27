 import{test,expect} from 'playwright/test';
 test("login test",async({page})=>
{
    await page.goto("file:///C:/Users/KK/Desktop/login.html");
    await page.getByRole('textbox',{name:'Username'}).fill('admin');
    await page.getByRole('textbox',{name:'Password'}).fill('123');
    await page.getByRole('button',{name:'Login'}).click();


});