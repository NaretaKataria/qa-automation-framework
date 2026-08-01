class InventoryPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.inventoryList = page.locator('.inventory_list');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async isLoaded() {
    return this.pageTitle.isVisible();
  }
}

module.exports = { InventoryPage };
