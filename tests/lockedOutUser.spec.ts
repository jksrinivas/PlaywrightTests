import { test, expect } from '@playwright/test';
import { sauceLoginPage } from '../src/pages/login-pages';
import { properties } from '../src/data/loginPageData';

test.beforeEach('GIVEN i am navigating to app', async ({page}) => {
  await page.goto(properties.url);
  await page.title();

});

test('I can login and my complete my order', async ({ page }) => {
  const loginPage = new sauceLoginPage(page);

  await test.step('WHEN i enter username and password and click submit button', async ({}) => {
    await loginPage.username.fill(properties.lockedOutUser);
    await loginPage.password.fill(properties.password);
    await loginPage.submit.click();

  });
  await test.step('THEN I should not be logged in', async ({ }) =>   {
    const getText = await loginPage.errorMessage.textContent();
    await console.log(getText);
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.')
    // Verify whether username and password fields are still filled with the entered values
    await expect(loginPage.username).toHaveValue(properties.lockedOutUser);
    await expect(loginPage.password).toHaveValue(properties.password);
    await expect(loginPage.submit).toBeEnabled();
    });
});

test.afterEach('AND i close my browser', async ({page}) => {
  await page.close();
});


