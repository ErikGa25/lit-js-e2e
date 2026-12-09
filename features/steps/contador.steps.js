import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('hago clic {int} veces en incrementar', async function (veces) {
  for (let i = 0; i < veces; i++) {
    await this.page.locator('mi-contador #incrementar').click();
  }
});

When('hago clic en reiniciar', async function () {
  await this.page.locator('mi-contador #reiniciar').click();
});

Then('el contador muestra {int}', async function (valor) {
  await expect(this.page.locator('mi-contador #valor')).toHaveText(String(valor));
});