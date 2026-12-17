const { test, expect } = require('@playwright/test');

test.describe('Contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact.html');
  });

  async function submit(page, { name, email, phone, message }) {
    await page.fill('#name', name);
    await page.fill('#email', email);
    await page.fill('#phone', phone);
    await page.fill('#message', message);
    await page.click('#contact-btn');
  }

  test('TC21 valid submission', async ({ page }) => {
    await submit(page, { name: 'Test', email: 'a@b.com', phone: '9876543210', message: 'Hello, this is a test.' });
    await expect(page.locator('#contact-success')).toHaveText('Message sent successfully');
  });

  test('TC22 empty form', async ({ page }) => {
    await page.click('#contact-btn');
    await expect(page.locator('#name-error')).toHaveText('Name is required');
    await expect(page.locator('#phone-error')).toHaveText('Phone is required');
  });

  test('TC23 phone with 9 digits', async ({ page }) => {
    await submit(page, { name: 'Test', email: 'a@b.com', phone: '987654321', message: 'Hello, this is a test.' });
    await expect(page.locator('#phone-error')).toHaveText('Phone must be 10 digits');
  });

  test('TC24 phone with letters', async ({ page }) => {
    await submit(page, { name: 'Test', email: 'a@b.com', phone: 'abcdefghij', message: 'Hello, this is a test.' });
    await expect(page.locator('#phone-error')).toHaveText('Phone must be 10 digits');
  });

  test('TC25 short message', async ({ page }) => {
    await submit(page, { name: 'Test', email: 'a@b.com', phone: '9876543210', message: 'Hi' });
    await expect(page.locator('#message-error')).toHaveText('Message must be at least 10 characters');
  });

  test('TC26 invalid email', async ({ page }) => {
    await submit(page, { name: 'Test', email: 'bad', phone: '9876543210', message: 'Hello, this is a test.' });
    await expect(page.locator('#email-error')).toHaveText('Enter a valid email');
  });
});