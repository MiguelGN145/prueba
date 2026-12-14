import { test, expect } from '@playwright/test'

test.describe('App E2E', () => {
  test('should load page', async ({ page }) => {
    await page.goto('https://example.com')
    await expect(page).toHaveTitle(/Example Domain/)
  })
})