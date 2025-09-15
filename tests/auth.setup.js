// @ts-check

import { test as setup } from "@playwright/test";

import fs from "fs";

const TOKEN_FILEPATH = "playwright/.auth/user.json";

setup('authenticate', async ({ page }) => {
    await page.goto('http://www.automationpractice.pl/index.php?controller=authentication&back=my-account');
    await page.locator('#email').fill('kelfreitas@gmail.com');
    await page.locator('#passwd').fill('Teste@123');
    await page.locator('#SubmitLogin').click();
    await page.waitForTimeout(5000);
    await page.context().storageState({ path: TOKEN_FILEPATH });
});