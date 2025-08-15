import { Page, Locator } from "@playwright/test";

export class sauceInventoryPage {
    readonly productTitle: Locator;
    readonly bagPackItem: Locator;
    readonly addToCart: Locator;
    readonly shoppingContainer: Locator;

constructor(page:Page){
    this.productTitle = page.locator('div.inventory_item_name');
    this.bagPackItem = page.locator('[data-test="item-4-title-link"]');
    this.addToCart = page.locator('[data-test="add-to-cart"]');
    this.shoppingContainer = page.locator('span.shopping_cart_badge');
}
async getProductNames(){
    return await this.productTitle.allTextContents();
}
async clickAddToCart(){
    await this.bagPackItem.click();
    await this.addToCart.click();
    await this.shoppingContainer.click();
}

}