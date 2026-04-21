import {test, expect} from '@playwright/test'

test ('verify title', async ({page}) => {
    //test.only();
    //test.fail();
    test.skip();
    //test.slow();
    //test.fixme();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const title = await page.title();
    expect(title).toBe('OrangeHRM');
    await page.waitForTimeout(5000)
})

test ('verify url', async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const url = await page.url();
    expect(url).toBe('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.waitForTimeout(5000)
})

test ('verify login button', async ({page}) =>{
    await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const button = await page.locator('button[type="submit"]')
    const buttonText = await button.textContent();
    await expect(buttonText).toBe(' Login ');
})