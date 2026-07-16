import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async open() {
        await this.page.goto('https://www.naukri.com/nlogin/login');
    }

    async login(email: string, password: string) {

        await this.fill(
            'input[placeholder="Enter Email ID / Username"]',
            email
        );

        await this.fill(
            'input[placeholder="Enter Password"]',
            password
        );

       await this.page.getByRole('button', {
    name: 'Login',
    exact: true
}).click();

        await this.wait();
    }
}