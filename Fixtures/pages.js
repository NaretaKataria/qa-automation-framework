const base = require('@playwright/test');
const { LoginPage } = require('../Pages/login');
const { InventoryPage } = require('../Pages/inventory');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

module.exports = { test, expect: base.expect };
