import{test,expect} from '@playwright/test';
test("tst",async({page})=>
{
    //tobefalsy()--value should be null/undefined/false/0
    let faslevalue=0;
    expect (faslevalue).toBeFalsy();
     //tobeTruthy value should not be null/undefined/false/0
     let trueValue="suii";
     expect (trueValue).toBeTruthy();
     //toBeNull value should be null
     let nullvalue=null;
     expect(nullvalue).toBeNull();
     //tocontain() string should contain a subsrting
     let val="account value is low";
     expect(val).toContain("low");
})
