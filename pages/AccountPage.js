export class AccountPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="page-title"]');
  }
}
