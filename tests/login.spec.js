import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { errors } from '../test-data/errors';
import { USER_EMAIL, USER_PASSWORD } from '../test-data/env';

let loginPage;

test.beforeEach(async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goTo();
  await homePage.clickSignInButton();

  loginPage = new LoginPage(page);
});

test('User can log in with valid email and password', async ({ page }) => {

  await loginPage.login(USER_EMAIL, USER_PASSWORD);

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
  await loginPage.login('', 'welcome01');

  await expect(loginPage.emailErrorContainer).toBeVisible();
  await expect(loginPage.emailErrorText).toHaveText(errors.EMAIL_REQUIRED_ERROR);
});

test('Password field shows required validation when left empty', async ({
  page,
}) => {
  await loginPage.login(USER_EMAIL, '');

  await expect(loginPage.passwordErrorContainer).toBeVisible();
  await expect(loginPage.passwordErrorText).toHaveText(errors.PASSWORD_REQUIRED_ERROR);
});

test('User cannot log in with an incorrect email', async ({ page }) => {
  await loginPage.login('customer@practicesoftwaretesting', USER_PASSWORD);

  await expect(loginPage.loginErrorContainer).toBeVisible();
  await expect(loginPage.loginErrorText).toHaveText(errors.INVALID_LOGIN_ERROR);
});

test('User cannot log in with an incorrect password', async ({ page }) => {
  await loginPage.login(USER_EMAIL, 'password');

  await expect(loginPage.loginErrorContainer).toBeVisible();
  await expect(loginPage.loginErrorText).toHaveText(errors.INVALID_LOGIN_ERROR);
});
