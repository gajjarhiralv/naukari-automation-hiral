import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

export class HomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async searchJob(skill: string, location: string) {

        await this.fill(
            'input[placeholder="Enter keyword / designation / companies"]',
            skill
        );

        await this.fill(
            'input[placeholder="Enter location"]',
            location
        );

        await this.page.keyboard.press('Enter');

        await this.wait();
    }
}