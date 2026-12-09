import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('agrego la tarea {string}', async function (tarea) {
  await this.page.locator('mi-tareas #nueva').fill(tarea);
  await this.page.locator('mi-tareas #agregar').click();
});

When('elimino la tarea {string}', async function (tarea) {
  await this.page
    .locator('mi-tareas li', { hasText: tarea })
    .locator('.eliminar')
    .click();
});

Then('la lista contiene {string}', async function (tarea) {
  await expect(this.page.locator('mi-tareas li', { hasText: tarea })).toBeVisible();
});

Then('la lista no contiene {string}', async function (tarea) {
  await expect(this.page.locator('mi-tareas li', { hasText: tarea })).toHaveCount(0);
});

Then('el total de tareas es {int}', async function (total) {
  await expect(this.page.locator('mi-tareas #total')).toHaveText(`Total: ${total}`);
});