import { test } from '@playwright/test';
import { LoginPage } from '../pages/Login';

test('Valid Login', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('Admin', 'admin123');
});