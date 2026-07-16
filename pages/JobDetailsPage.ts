import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

export class JobDetailsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async apply() {

        const applyBtn = this.page.locator('text=Apply');

        if (await applyBtn.count() > 0) {

            await applyBtn.click();

            await this.wait();

            console.log('Applied Successfully');
        }
    }

    async alreadyApplied() {

        return await this.page
            .locator('text=Already Applied')
            .count() > 0;
    }

    async externalJob() {

        return await this.page
            .locator('text=Apply on company site')
            .count() > 0;
    }
}