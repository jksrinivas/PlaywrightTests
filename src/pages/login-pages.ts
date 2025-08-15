import { Page, Locator } from "@playwright/test";

export class sauceLoginPage {
    readonly pageHeader:Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly submit: Locator;
    readonly errorMessage: Locator;



constructor(page: Page) {
    this.pageHeader = page.getByText('Swag Labs');
    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.submit = page.locator('[data-test="login-button"]')
    this.errorMessage = page.locator('[data-test="error"]');
   
}
async loginWithValidUsernameAndPassword(user,pass){
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.submit.click();
}

}
