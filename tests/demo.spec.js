let message = "Hello";
message = 5;

function add(a, b) {
    return a + b;
  }
  add(3, "4"); 


  const person = { name: "Alice", age: 25 };
  person.favoriteColor = "blue";

  const { expect } = require("@playwright/test");


  class Person {
    constructor(name) {
      this.name = name;
    }
  }
  import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByLabel('Main', { exact: true }).getByRole('link', { name: 'Java' }).click();
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: '.NET' }).click();
  await page.getByRole('link', { name: 'API', exact: true }).click();
  await page.getByLabel('Docs sidebar').getByRole('link', { name: 'APIRequest', exact: true }).click();
  await page.getByRole('button', { name: 'Classes' }).click();
  await page.getByRole('link', { name: 'LocatorAssertions' }).click();
  await page.getByRole('link', { name: 'ToHaveAccessibleDescriptionAsync', exact: true }).click();
  await page.getByRole('link', { name: 'PageAssertions', exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Stack Overflow' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'Playwright giving me hard' }).click();
});