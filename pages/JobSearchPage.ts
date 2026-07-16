import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

export class JobSearchPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async applyFilters() {

      

        if (await this.page.locator('text=Easy Apply').count() > 0)
            await this.click('text=Easy Apply');

        if (await this.page.locator('text=0-3 Yrs').count() > 0)
            await this.click('text=0-3 Yrs');
    }

    async totalJobs() {

        return await this.page
            .locator('.srp-jobtuple-wrapper')
            .count();
    }

    async openJob(index: number) {

        await this.page
            .locator('.srp-jobtuple-wrapper')
            .nth(index)
            .click();
    }
}