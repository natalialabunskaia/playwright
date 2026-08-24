import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

let loginPage;

test.beforeEach(async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goTo();
  await homePage.clickSignInButton();

  loginPage = new LoginPage(page);
});

test('User can log in with valid email and password', async ({ page }) => {
  await loginPage.fillEmailInput('customer@practicesoftwaretesting.com');
  await loginPage.fillPasswordInput('welcome01');
  await loginPage.clickLoginButton();

  const accountPage = new AccountPage(page);

  await expect(accountPage.pageTitle).toBeVisible();
  await expect(accountPage.pageTitle).toHaveText('My account');
});

test('Register your account link is visible and navigates to the register page', async ({
  page,
}) => {
  await expect(loginPage.registerLink).toBeVisible();
  await expect(loginPage.registerLink).toHaveText('Register your account');

  await loginPage.clickRegisterLink();

  const registerPage = new RegisterPage(page);

  await expect(registerPage.registerForm).toBeVisible();
});

test('Forgot your password link is visible and navigates to the forgot password page', async ({
  page,
}) => {
  await expect(loginPage.forgotPasswordLink).toBeVisible();
  await expect(loginPage.forgotPasswordLink).toHaveText(
    'Forgot your Password?',
  );

  await loginPage.clickForgotPasswordLink();

  const forgotPasswordPage = new ForgotPasswordPage(page);

  await expect(forgotPasswordPage.forgotPasswordForm).toBeVisible();
});

test('Email field shows required validation when left empty', async ({
  page,
}) => {
  await loginPage.fillEmailInput('');
  await loginPage.fillPasswordInput('welcome01');
  await loginPage.clickLoginButton();

  await expect(loginPage.emailErrorContainer).toBeVisible();
  await expect(loginPage.emailErrorText).toHaveText('Email is required');
});

test('Password field shows required validation when left empty', async ({
  page,
}) => {
  await loginPage.fillEmailInput('customer@practicesoftwaretesting.com');
  await loginPage.fillPasswordInput('');
  await loginPage.clickLoginButton();

  await expect(loginPage.passwordErrorContainer).toBeVisible();
  await expect(loginPage.passwordErrorText).toHaveText('Password is required');
});

test('User cannot log in with an incorrect email', async ({ page }) => {
  await loginPage.fillEmailInput('customer@practicesoftwaretesting');
  await loginPage.fillPasswordInput('welcome01');
  await loginPage.clickLoginButton();

  await expect(loginPage.loginErrorContainer).toBeVisible();
  await expect(loginPage.loginErrorText).toHaveText(
    'Invalid email or password',
  );
});

test('User cannot log in with an incorrect password', async ({ page }) => {
  await loginPage.fillEmailInput('customer@practicesoftwaretesting.com');
  await loginPage.fillPasswordInput('welcome');
  await loginPage.clickLoginButton();

  await expect(loginPage.loginErrorContainer).toBeVisible();
  await expect(loginPage.loginErrorText).toHaveText(
    'Invalid email or password',
  );
});
