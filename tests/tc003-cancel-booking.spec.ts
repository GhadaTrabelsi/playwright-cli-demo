// Author: Ghada TRABELSI
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const USERNAME = 'rahulshetty1@gmail.com';
const PASSWORD = 'Magiclife1!';

test.describe('TC-003: Cancel a single booking from the detail page', () => {
  let bookingId: string;

  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto(`${BASE_URL}/login`);
    await page.getByRole('textbox', { name: 'Email' }).fill(USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(`${BASE_URL}/`);

    // Create a booking on event 3 (Dilli Diwali Mela) as precondition
    await page.goto(`${BASE_URL}/events/3`);
    await page.getByRole('textbox', { name: 'Full Name*' }).fill('Rahul Shetty');
    await page.getByTestId('customer-email').fill(USERNAME);
    await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9876543210');
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    // Wait for booking API to return 201 and extract created booking ID
    const bookingResponse = await page.waitForResponse(
      (res) => res.url().includes('/api/bookings') && res.request().method() === 'POST'
    );
    const body = await bookingResponse.json();
    bookingId = body._id ?? body.id ?? body.bookingId;

    // Navigate to the booking detail page
    await page.goto(`${BASE_URL}/bookings/${bookingId}`);
    await expect(page).toHaveURL(`${BASE_URL}/bookings/${bookingId}`);
  });

  test('cancels booking from detail page and verifies removal from list', async ({ page }) => {
    // Step 1 — Verify we are on the booking detail page with a confirmed booking
    await expect(page.getByText('confirmed')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel Booking' })).toBeVisible();

    // Step 2 — Click "Cancel Booking"
    await page.getByRole('button', { name: 'Cancel Booking' }).click();

    // Step 3 — Confirm in the dialog by clicking "Yes, cancel it"
    const dialog = page.getByRole('dialog', { name: 'Cancel this booking?' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Yes, cancel it' }).click();

    // Expected Result 1 — Success toast appears
    await expect(page.getByText('Booking cancelled successfully')).toBeVisible();

    // Expected Result 2 — User is redirected to /bookings
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    // Expected Result 3 — Cancelled booking no longer appears in the list
    await expect(page.getByText(bookingId)).not.toBeVisible();
  });
});
