import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('escribo {string} y {string} en el formulario de login', async function (email, password) {
  await this.page.locator('mi-login #email').fill(email);
  await this.page.locator('mi-login #password').fill(password);
});

When('envío el formulario de login', async function () {
  await this.page.locator('mi-login button[type="submit"]').click();
});

Then('veo el mensaje de login {string}', async function (texto) {
  await expect(this.page.locator('mi-login #mensaje')).toHaveText(texto);
});

Then('veo el error de login {string}', async function (texto) {
  await expect(this.page.locator('mi-login #error')).toHaveText(texto);
});