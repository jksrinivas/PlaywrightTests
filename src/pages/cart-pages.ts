import { Page, Locator } from "@playwright/test";

export class sauceCartPage {
    readonly checkPrice: Locator;
    readonly productInfo: Locator;
    readonly checkout: Locator;

    constructor (page:Page){
        this.checkPrice = page.locator('div.inventory_item_price');
        this.productInfo = page.locator('[data-test="inventory-item-name"]');
        this.checkout = page.locator('[data-test="checkout"]');
        //data-test="inventory-item-name"
        //data-test="inventory-item-name"
    }

    async clickCheckOutButton(){
        await this.checkout.click();
    }

}