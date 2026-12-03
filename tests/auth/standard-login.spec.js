import { test, expect } from '../../src/fixtures/base.fixture.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';
import { LoginPage } from '../../src/pages/LoginPage.js';
import users from '../data/users.json' with { type: 'json' };

test.describe('Standard user login', () => {

  test('standard_user reaches the inventory page @smoke @critical', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await test.step('Log in as the standard user', async () => {
      await loginPage.goto();
      await loginPage.loginAs(users.standard);
    });

    await expect(inventoryPage.productsTitle).toBeVisible();
    await expect(page).toHaveURL(/\/inventory\.html$/);

  });

});
