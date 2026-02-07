const { Builder, By, Key, until } = require('selenium-webdriver');
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');

let driver;

Before(async () => {
  driver = await new Builder().forBrowser('chrome').build();
});

After(async () => {
  await driver.quit();
});

Given('користувач відкриває головну сторінку', async () => {
  await driver.get('https://automationexercise.com/');
});

When('користувач переходить на сторінку Signup/Login', async () => {
  await driver.findElement(By.linkText('Signup / Login')).click();
});

When('вводить ім\'я {string} та email {string}', async (name, email) => {
  await driver.findElement(By.name('name')).sendKeys(name);
  await driver.findElement(By.css('input[data-qa="signup-email"]')).sendKeys(email);
});

When('натискає кнопку Signup', async () => {
  await driver.findElement(By.css('button[data-qa="signup-button"]')).click();
});

Then('з\'являється форма Enter Account Information', async () => {
  const heading = await driver.findElement(By.css('h2')).getText();
  if (!heading.includes('Enter Account Information')) {
    throw new Error('Форма не з\'явилась');
  }
});
