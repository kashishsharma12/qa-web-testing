const { test, expect } = require('@playwright/test');

const user = { name: 'Test User', email: 'test@example.com', password: 'Test1234' };

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login.html');
    await page.evaluate((u) => localStorage.setItem('users', JSON.stringify([u])), user);
  });

  test('TC12 valid login opens dashboard', async ({ page }) => {
    await page.fill('#email', user.email);
    await page.fill('#password', user.password);
    await page.click('#login-btn');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('#welcome')).toHaveText('Welcome, Test User');
  });

  test('TC13 wrong password', async ({ page }) => {
    await page.fill('#email', user.email);
    await page.fill('#password', 'WrongPass1');
    await page.click('#login-btn');
    await expect(page.locator('#login-error')).toHaveText('Invalid email or password');
  });

  test('TC14 unregistered email', async ({ page }) => {
    await page.fill('#email', 'nobody@example.com');
    await page.fill('#password', 'Test1234');
    await page.click('#login-btn');
    await expect(page.locator('#login-error')).toHaveText('Invalid email or password');
  });

  test('TC15 empty fields', async ({ page }) => {
    await page.click('#login-btn');
    await expect(page.locator('#email-error')).toHaveText('Email is required');
    await expect(page.locator('#password-error')).toHaveText('Password is required');
  });

  test('TC19 logout returns to login', async ({ page }) => {
    await page.fill('#email', user.email);
    await page.fill('#password', user.password);
    await page.click('#login-btn');
    await page.click('#logout-btn');
    await expect(page).toHaveURL(/login/);
  });

  test('TC20 dashboard blocked without login', async ({ page }) => {
    await page.goto('/dashboard.html');
    await expect(page).toHaveURL(/login/);
  });
});