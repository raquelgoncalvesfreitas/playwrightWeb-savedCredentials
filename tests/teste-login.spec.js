import { test, expect } from '@playwright/test';

test('teste de Login 1 - My account', async ({ page }) => {
  await page.goto('/index.php?controller=my-account')
  await page.getByRole('link', { name: 'My account' }).click();  
  await expect(page.getByText('Welcome to your account. Here')).toBeVisible();
});

test('teste de Login 2 - Address', async ({ page }) => {
  await page.goto('/index.php?id_category=3&controller=category')  
  await expect(page.getByText('Faded Short Sleeve T-shirts')).toBeVisible(); 
});