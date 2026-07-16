import { Page } from '@playwright/test';

export class BasePage {

    constructor(public page: Page) {}

    async click(locator: string) {
        await this.page.locator(locator).click();
    }

    async fill(locator: string, value: string) {
        await this.page.locator(locator).fill(value);
    }

    async wait() {
        await this.page.waitForLoadState('networkidle');
    }
}