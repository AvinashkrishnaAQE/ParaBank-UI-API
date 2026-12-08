import { test, expect } from '../../../src/fixtures/bank.fixture';

test.describe('PBUIQE-TC-67 Empty login validation', () => {
    test('Empty credentials show validation error and keep user signed out', async ({ login }) => {
        await test.step('Submit the login form with empty credentials', async () => {
            await login.login('', '');
        });

        await test.step('Verify the login validation error is visible', async () => {
            await expect(login.content.getByText('Please enter a username and password.', { exact: true }).describe('ParaBank empty-login validation error message')).toBeVisible();
        });

        await test.step('Verify the user remains signed out', async () => {
            await expect(login.content.getByRole('heading', { name: 'Customer Login', exact: true }).describe('Customer Login heading confirming the user is signed out')).toBeVisible();
        });
    });
});
