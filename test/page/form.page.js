class FormPage {
    
    // ---------------- SELECTORES ----------------
    get MenuForms() { return $('~Forms'); }
    get inputText() { return $('~text-input'); } 
    get campoTexto() { return $('~input-text'); } 
    get resultadoCampoTexto() { return $('~input-text-result'); }
    get switch() { return $('~switch'); }
    
    // Dropdown mapeado corretamente para o ambiente Android
    get dropdownMenu() { return $("-android uiautomator:new UiSelector().resourceId(\"text_input\")"); }
    get activeButton() { return $('~button-Active'); }
    
    // CORRIGIDO DE FATO: Sintaxe nativa padrão do WDIO usando '#' para IDs
    get popupMessage() { return $('id=android:id/message'); } 
    get popupOkButton() { return $('id=android:id/button1'); } 

    // ---------------- MÉTODOS ----------------
    
    async abrirMenuForms() {
        await this.MenuForms.waitForDisplayed({ timeout: 5000 });
        await this.MenuForms.click();
    }

    async preencherFormulario(texto) {
        await this.inputText.waitForDisplayed({ timeout: 5000 });
        await this.inputText.setValue(texto);
    }

    async obterResultadoCampoTexto() {
        await this.resultadoCampoTexto.waitForDisplayed({ timeout: 3000 });
        return await this.resultadoCampoTexto.getText();
    }

    async clicarSwitch() {
        await this.switch.waitForDisplayed({ timeout: 3000 });
        await this.switch.click();
    }

    // CORRIGIDO: Agora aceita o texto dinâmico para validar o elemento na tela
    async verificarOpcaoSelecionada(text) {
        const elementoOpcao = await $(`-android uiautomator:new UiSelector().text("${text}")`);
        await elementoOpcao.waitForDisplayed({ timeout: 3000 });
        return await elementoOpcao.isDisplayed();
    }

    // CORRIGIDO: Removido o 'this.' incorreto da variável local
    async selectDropdownOption(text) {
        await this.dropdownMenu.waitForDisplayed({ timeout: 3000 });
        await this.dropdownMenu.click();
        
        const options = await $(`-android uiautomator:new UiSelector().text("${text}")`);
        await options.waitForDisplayed({ timeout: 3000 }); // Correção aqui (sem o this)
        await options.click();
    }

    async clicarActiveButton() {
        await this.activeButton.waitForDisplayed({ timeout: 3000 });
        await this.activeButton.click();
    }

    async obterTextoAlert() {
        await this.popupMessage.waitForDisplayed({ timeout: 3000 });
        return await this.popupMessage.getText();
    }

    async fecharAlert() {
        await this.popupOkButton.waitForDisplayed({ timeout: 3000 });
        await this.popupOkButton.click();
    }
}

export default new FormPage();