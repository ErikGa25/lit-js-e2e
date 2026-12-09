import { Given } from '@cucumber/cucumber';

Given('que he abierto la aplicación', async function () {
  await this.page.goto('http://localhost:5173');
});