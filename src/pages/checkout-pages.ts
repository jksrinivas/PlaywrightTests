import { Page,Locator } from "@playwright/test";

export class sauceCheckOutPage {
    readonly userFirstName: Locator;
    readonly userLastName: Locator;
    readonly postalCode: Locator;
    readonly continueBtn: Locator;
    readonly itemPrice:Locator;
    readonly itemTax:Locator;
    readonly totalPrice:Locator;
    readonly finishButton:Locator;
    readonly successMessage:Locator;

    constructor(page:Page){
        this.userFirstName = page.locator('[data-test="firstName"]');
        this.userLastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueBtn = page.locator('[data-test="continue"]');
        this.itemPrice = page.locator('[data-test="inventory-item-price"]');
        this.itemTax = page.locator('.summary_tax_label');
        this.totalPrice = page.locator('.summary_total_label');
        this.finishButton = page.locator('[data-test="finish"]');
        this.successMessage = page.locator('[data-test="complete-header"]');
    }
    async fillInUserDetails(user,pass,postcode){
        await this.userFirstName.fill(user);
        await this.userLastName.fill(pass);
        await this.postalCode.fill(postcode);
        await this.continueBtn.click();
    }
    async clickFinishBtn(){
        //await this.finishButton.scrollIntoViewIfNeeded();
        await this.finishButton.click();
    }
}