import { After, Before } from '@cucumber/cucumber';
import { Browser, Page, chromium } from '@playwright/test';

declare module '@cucumber/cucumber' {
  interface World {
    browser: Browser;
    page: Page;
  }
}

Before(async function () {
  this.browser = await chromium.launch({ headless: false });
  this.page = await this.browser.newPage();
});

After(async function () {
  await this.page?.close();
  await this.browser?.close();
});
