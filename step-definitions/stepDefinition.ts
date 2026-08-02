import { Given, When, Then } from "@cucumber/cucumber";
import { FrameLocator } from "@playwright/test";
import { CommonUtils } from "../util/CommonUtils";
import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";
import { AssertUtil } from "../util/AssertUtil";
import configData from "../config/configData.json";

const loginPage = new LoginPage();
const pimPage = new PIMPage();

let pimFrame: FrameLocator;

Given('log in to the application', async function () {
    await loginPage.login();
});

Then('verify Welcome selenium', async function () {
    await AssertUtil.assertEquals(
        await CommonUtils.getElementText(loginPage.getWelcomePage()),
        "Welcome Uday1"
    );
});

When('move the mouse to the PIM', async function () {
    await CommonUtils.moveToElement(pimPage.getPim());
});

When('click on the Add Employee button', async function () {
    await CommonUtils.clickElement(pimPage.getAddEmp());
});

When('switch to the iframe', async function () {

    pimFrame = await CommonUtils.switchToFrame(
        pimPage.getIframe()
    );

    await AssertUtil.assertEquals(
        await CommonUtils.getElementTextInFrame(
            pimFrame,
            pimPage.getPimAddEmp()
        ),
        "PIM : Add Employee"
    );
});

When(
    'enter the first name {string} into the first name field',
    async function (firstname: string) {

        await CommonUtils.enterValueInFrame(
            pimFrame,
            pimPage.getFirstName(),
            firstname
        );

    }
);

When(
    'enter the last name {string} into the last name field',
    async function (lastname: string) {

        await CommonUtils.enterValueInFrame(
            pimFrame,
            pimPage.getLastName(),
            lastname
        );

    }
);

When('click the Save button to add the new employee', async function () {

    await CommonUtils.clickElementInFrame(
        pimFrame,
        pimPage.getSave()
    );

});

When('click the Edit button', async function () {

    await CommonUtils.clickElementInFrame(
        pimFrame,
        pimPage.getEdit()
    );

});

Then('verify checkbox inside a frame', async function () {

    await AssertUtil.assertTrue(
        await CommonUtils.isChecked(
            pimFrame,
            pimPage.getChkSmoker()
        )
    );

    await CommonUtils.clickElementInFrame(
        pimFrame,
        pimPage.getSave()
    );

});

When('click the Back button to return to the previous page', async function () {

    await CommonUtils.clickElementInFrame(
        pimFrame,
        pimPage.getBackButton()
    );

});

When('search employee first name in search field', async function () {

    await CommonUtils.selectDropdownValue(
        pimFrame,
        pimPage.getSearchByDropdown(),
        "Emp. First Name"
    );

});

When('enter employee first name in search field', async function () {

    await CommonUtils.enterValueInFrame(
        pimFrame,
        pimPage.getSearchFor(),
        configData.SearchFor
    );

});

When('click the search button', async function () {

    await CommonUtils.clickElementInFrame(
        pimFrame,
        pimPage.getSearchButton()
    );

});

Then(
    'verify that the employee name displayed matches {string}',
    async function (expectedName: string) {

        await AssertUtil.assertEquals(
            await CommonUtils.getElementTextInFrame(
                pimFrame,
                pimPage.getEmployeeName()
            ),
            expectedName
        );

    }
);