import { test, expect } from '@playwright/test';
import { sauceLoginPage } from '../src/pages/login-pages';
import { properties } from '../src/data/loginPageData';
import { sauceInventoryPage } from '../src/pages/inventory-pages'; 
import {sauceCartPage} from '../src/pages/cart-pages';
import { sauceCheckOutPage } from '../src/pages/checkout-pages';



test.beforeEach('GIVEN i am navigating to app', async ({page}) => {
  await page.goto(properties.url);
  await page.title();

});

test('I can login and my complete my order', async ({ page }) => {
  const loginPage = new sauceLoginPage(page);
  const productPage = new sauceInventoryPage(page);
  const cartPage = new sauceCartPage(page);
  const checkout = new sauceCheckOutPage(page);

  await test.step('WHEN i enter username and password and click submit button', async ({}) => {
    await loginPage.loginWithValidUsernameAndPassword(properties.username, properties.password);
    await expect(page).toHaveTitle('Swag Labs');

  });
  await test.step('THEN I can the product names', async ({ }) =>   {
    await expect(productPage.productTitle).toHaveCount(6);
    const productNames = await productPage.getProductNames();
    console.log(productNames);
  });
  await test.step('THEN I click the product to add to the basket', async ({}) => {
    await productPage.clickAddToCart();
    await expect(page).toHaveURL(properties.url + 'cart.html');
    });
    await test.step('THEN I checkout the item', async ({}) => {
    await expect(cartPage.checkPrice).toContainText('29.99');
    await expect(cartPage.productInfo).toContainText('Sauce Labs Backpack');
    await cartPage.clickCheckOutButton();
    await expect(page).toHaveURL(properties.url +'checkout-step-one.html');
  });
  await test.step('THEN I enter my details and click continue button', async ({}) => {
    await checkout.fillInUserDetails(properties.firstName,properties.lastName,properties.postCode);
    await expect(page).toHaveURL(properties.url + 'checkout-step-two.html');
  }); 
 await test.step('AND I click finish button to complete my order', async({}) => {  
   // page.waitForTimeout(1000);
    expect(await cartPage.productInfo.isVisible()).toBeTruthy();
    await expect(cartPage.checkPrice).toContainText(properties.bagPackItemPrice);
    await expect (checkout.itemTax).toContainText(properties.bagPackTaxAmount);
    await expect(checkout.totalPrice).toContainText(properties.bagPackTotalPrice);
    await checkout.finishButton.click();
    await expect(checkout.successMessage).toContainText('Thank you for your order!');
  
  })
});

test.afterEach('AND i close my browser', async ({page}) => {
  await page.close();
});


