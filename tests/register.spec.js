const { test, expect } = require('@playwright/test');

test.describe('Registration', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register.html');
  });

  async function fillForm(page, { name, email, password, confirm }) {
    await page.fill('#name', name);
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.fill('#confirm', confirm);
    await page.click('#register-btn');
  }

  test('TC01 valid registration', async ({ page }) => {
    await fillForm(page, { name: 'Test User', email: 'test@example.com', password: 'Test1234', confirm: 'Test1234' });
    await expect(page.locator('#register-success')).toHaveText('Registration successful');
  });

  test('TC02 empty form shows required errors', async ({ page }) => {
    await page.click('#register-btn');
    await expect(page.locator('#name-error')).toHaveText('Name is required');
    await expect(page.locator('#email-error')).toHaveText('Email is required');
    await expect(page.locator('#password-error')).toHaveText('Password is required');
    await expect(page.locator('#confirm-error')).toHaveText('Confirm your password');
  });

  test('TC04 invalid email', async ({ page }) => {
    await fillForm(page, { name: 'Test User', email: 'abc', password: 'Test1234', confirm: 'Test1234' });
    await expect(page.locator('#email-error')).toHaveText('Enter a valid email');
  });

  test('TC06 short password', async ({ page }) => {
    await fillForm(page, { name: 'Test User', email: 'test@example.com', password: 'Ab1', confirm: 'Ab1' });
    await expect(page.locator('#password-error')).toHaveText('Password must be at least 8 characters');
  });

  test('TC07 password without a number', async ({ page }) => {
    await fillForm(page, { name: 'Test User', email: 'test@example.com', password: 'Password', confirm: 'Password' });
    await expect(page.locator('#password-error')).toHaveText('Password must contain a number');
  });

  test('TC08 passwords do not match', async ({ page }) => {
    await fillForm(page, { name: 'Test User', email: 'test@example.com', password: 'Test1234', confirm: 'Test9999' });
    await expect(page.locator('#confirm-error')).toHaveText('Passwords do not match');
  });

  test('TC09 duplicate email is rejected', async ({ page }) => {
    const data = { name: 'Test User', email: 'dup@example.com', password: 'Test1234', confirm: 'Test1234' };
    await fillForm(page, data);
    await expect(page.locator('#register-success')).toHaveText('Registration successful');
    await fillForm(page, data);
    await expect(page.locator('#email-error')).toHaveText('Email already registered');
  });

  test('TC10 duplicate email with different case is rejected', async ({ page }) => {
    await fillForm(page, { name: 'Test User', email: 'case@example.com', password: 'Test1234', confirm: 'Test1234' });
    await fillForm(page, { name: 'Test User', email: 'CASE@example.com', password: 'Test1234', confirm: 'Test1234' });
    await expect(page.locator('#email-error')).toHaveText('Email already registered');
  });
});