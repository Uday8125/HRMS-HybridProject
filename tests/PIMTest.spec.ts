
import "../step-definitions/BaseTest";  //This is the key
import { FrameLocator, test, } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { AssertUtil } from "../util/AssertUtil";
import { CommonUtils } from "../util/CommonUtils";
import { PIMPage } from "../pages/PIMPage";
import configData from "../config/configData.json";


const loginPage = new LoginPage();
const pimPage : PIMPage = new PIMPage();



test.only("Verify that an employee can be added successfully", async (page) => {

    // Login
    await loginPage.login();


    await AssertUtil.assertEquals(await CommonUtils.getElementText(loginPage.getWelcomePage()),"Welcome Uday1");

    await CommonUtils.moveToElement(pimPage.getPim());

    await CommonUtils.clickElement(pimPage.getAddEmp());


    let pimFrame: FrameLocator = await CommonUtils.switchToFrame(pimPage.getIframe());  //await this.page.frameLocator(selector);

    await AssertUtil.assertEquals(await CommonUtils.getElementTextInFrame(pimFrame,pimPage.getPimAddEmp()),"PIM : Add Employee");

   await CommonUtils.enterValueInFrame(pimFrame,pimPage.getFirstName(), configData.firstname);

   await CommonUtils.enterValueInFrame(pimFrame,pimPage.getLastName(), configData.lastname);

   await CommonUtils.clickElementInFrame(pimFrame,pimPage.getSave());

   await CommonUtils.clickElementInFrame(pimFrame,pimPage.getEdit());

  await AssertUtil.assertTrue(await CommonUtils.isChecked(pimFrame,pimPage.getChkSmoker())); 

  await CommonUtils.clickElementInFrame(pimFrame,pimPage.getSave());

  await CommonUtils.clickElementInFrame(pimFrame,pimPage.getBackButton());

 await CommonUtils.selectDropdownValue(pimFrame,pimPage.getSearchByDropdown(),"Emp. First Name");

 await CommonUtils.enterValueInFrame(pimFrame,pimPage.getSearchFor(), configData.SearchFor);

  await CommonUtils.clickElementInFrame(pimFrame,pimPage.getSearchButton());
 

await AssertUtil.assertEquals(await CommonUtils.getElementTextInFrame(pimFrame,pimPage.getEmployeeName()),"Hanu DSU");


await CommonUtils.hardWait(5);




});





/*

test("Verify that the search functionality returns the correct employee", async () =>{

  //await AssertUtil.assertTrue("Akki", "Akki");

  await loginPage.login();
  await AssertUtil.assertEquals(await CommonUtils.getElementText(loginPage.getWelcomePage()),"Welcome Uday1");

  await CommonUtils.moveToElement(pimPage.getPim());
  


});



test("Verify that employee details can be edited successfully", async () =>{

   await AssertUtil.assertTrue("Akki", "Akki");

}); 


test("Verify that an employee can be deleted successfully", async () =>{

   await CommonUtils.moveToElement(pimPage.getPim());

   await CommonUtils.clickElement(pimPage.getAddEmp());

}); 

*/
