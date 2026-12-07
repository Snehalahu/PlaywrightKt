import { test, expect } from '@playwright/test';
import { env } from '../../config/env';

test.describe('Assignment 1 - Framework Setup', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(
      `/testing/framework-setup/login?a=${encodeURIComponent(env.assignment1Token)}`
    );

    await page.getByTestId('env-email').fill(env.email);
  });

  test('Sign in with the credentials from your .env file', async ({ page }) => {
    await page.getByTestId('env-password').fill(env.password);
    await page.getByTestId('env-submit').click();

    await expect(page.getByTestId('env-success')).toBeVisible();
  });

  test('Wrong password shows the error (same config)', async ({ page }) => {
    await page.getByTestId('env-password').fill(`${env.password}-invalid`);
    await page.getByTestId('env-submit').click();

    await expect(page.getByTestId('env-error')).toBeVisible();
  });

});