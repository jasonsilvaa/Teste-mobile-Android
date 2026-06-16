// test/pageobjects/login.page.js
class LoginPage {
    get menuLogin() { return $('~Login'); }
    get inputEmail() { return $('~input-email'); }
    get inputPassword() { return $('~input-password'); }
    get btnSubmit() { return $('~button-LOGIN'); }
    get successMessage() { return $('id=android:id/message'); }
    get errorMessage() { return $('//android.widget.TextView[@text="Please enter a valid email address"]'); }
    get errorPasswordMessage() { return $('//android.widget.TextView[@text="Please enter at least 8 characters"]');}
    
    async abrirMenuLogin() {
        await this.menuLogin.click();
    }

    async login(email, password) {
        await this.inputEmail.clearValue();
        await this.inputEmail.setValue(email);
        await this.inputPassword.clearValue();
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    async loginWithInvalidEmail(email, password) {
        // ❌ REMOVED: await this.menuLogin.click(); -> Preventing the double-click bug
        await this.inputEmail.clearValue();
        await this.inputEmail.setValue(email);
        await this.inputPassword.clearValue();
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }
    async loginWithInvalidPassword(email, password) {
        // ❌ REMOVED: await this.menuLogin.click(); -> Preventing the double-click bug
        await this.inputEmail.clearValue();
        await this.inputEmail.setValue(email);
        await this.inputPassword.clearValue();
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }
}

export default new LoginPage();