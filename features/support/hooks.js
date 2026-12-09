import {
  BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout,
} from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

setDefaultTimeout(20_000);

let server;
let browser;

BeforeAll(async () => {
  server = await createServer({
    logLevel: 'error',
    server: { port: 5173, strictPort: true },
  });
  await server.listen();
  browser = await chromium.launch({
    headless: process.env.HEADED !== '1',
    slowMo: process.env.HEADED === '1' ? 300 : 0,
  });
});

AfterAll(async () => {
  await browser?.close();
  await server?.close();
});

Before(async function () {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function ({ result }) {
  if (result?.status === Status.FAILED) {
    this.attach(await this.page.screenshot(), 'image/png');
  }
  await this.context.close();
});