//@ts-check
const {test, expect}= require ("@playwright/test")
test ('Alert in playwright', async({page}) =>{


    await page.goto ('https://demo.automationtesting.in/Alerts.html');

    await page.locator ('//a[normalize-space()="Alert with OK"]').click();
    await page.locator ('//button[contains(text(),"click the button to display an"]').click();
    await page.waitForTimeout (5000);
})