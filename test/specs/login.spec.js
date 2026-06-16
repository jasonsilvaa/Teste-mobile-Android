// test/specs/login.spec.js
import LoginPage from '../page/login.page.js'; // 🔥 Added missing import

describe('Funcionalidade: Login', () => {

    beforeEach(async () => {
        // This opens the login menu before EVERY test
        await LoginPage.abrirMenuLogin();
    });

    it('Deve fazer login com sucesso', async () => {
        await LoginPage.login('jasonsilva@gmail.com', '12345678');
        await expect(LoginPage.successMessage).toHaveText('You are logged in!');
        await $('id=android:id/button1').click(); // Close the success dialog to reset state for next test
    });

    it('Deve falhar ao fazer login com email invalido', async () => {
        // The menu is already open thanks to beforeEach
        await LoginPage.loginWithInvalidEmail('jasonsilva', '12345678');
        await expect(LoginPage.errorMessage).toHaveText('Please enter a valid email address');
    });
    it('Deve falhar ao fazer login com senha incorreta', async () => {
        await LoginPage.loginWithInvalidPassword('jasonsilva@gmail.com', '123');
        await driver.pause(1000); // Small pause to ensure error message is displayed
        await expect(LoginPage.errorPasswordMessage).toHaveText('Please enter at least 8 characters');
        
       
    });
});