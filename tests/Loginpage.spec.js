import {expect, test} from '@playwright/test';

test('Home Page validation', async ({page}) =>{
await page.goto('https://www.nammaqa.com');

await expect(page).toHaveTitle('NammaQA-community platform');
await page.pause();
 const closePopup = page.getByRole('button', { name: 'Close' });

    if (await closePopup.isVisible()) {
        await closePopup.click();
    }
await page.getByRole('link', { name: 'Start Learning' }).click();

await page.getByLabel('Software Testing').visible();
await page.getByRole('link', {name: 'View all courses & batches'}).click();
await page.getByRole('link',{ name: '← Back to Home'}).click();
});