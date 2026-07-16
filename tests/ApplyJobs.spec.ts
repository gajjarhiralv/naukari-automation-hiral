import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { JobSearchPage } from '../pages/JobSearchPage';
import { JobDetailsPage } from '../pages/JobDetailsPage';

test('Apply Naukri Jobs', async ({ page }) => {

    const login = new LoginPage(page);
    const home = new HomePage(page);
    const search = new JobSearchPage(page);
    const job = new JobDetailsPage(page);

    await login.open();

    await login.login(
        process.env.EMAIL!,
        process.env.PASSWORD!
    );

    await home.searchJob(
        'QA Engineer',
        'Remote'
    );

    await search.applyFilters();

    const total = await search.totalJobs();

    for (let i = 0; i < total; i++) {

        await search.openJob(i);

        if (await job.alreadyApplied())
            continue;

        if (await job.externalJob())
            continue;

        await job.apply();
    }
});