import FormPage from '../page/form.page.js'; 

describe('Funcionalidade: Tela de formulário', () => {
    
    beforeEach(async () => {
        await FormPage.abrirMenuForms();
    });

    afterEach(async () => {
        // Fluxo moderno para reiniciar o app entre os testes e evitar efeito colateral
        const bundleId = await driver.getCurrentPackage(); 
        await driver.terminateApp(bundleId);
        await driver.activateApp(bundleId);
    });

    it('Deve digitar no campo de texto e validar o resultado replicado', async () => {
        const textoParaValidar = 'Teste de Formulário';

        await FormPage.preencherFormulario(textoParaValidar);
        const textoResultado = await FormPage.obterResultadoCampoTexto();
        
        await expect(textoResultado).toEqual(textoParaValidar);
    });

    it('Deve alternar o estado do componente Switch', async () => {
        // Interage com o Switch (liga/desliga)
        await FormPage.clicarSwitch();
        
        // Dica extra: Se tiver mapeado o texto de estado do switch, adicione o expect dele aqui
    });

    it('Deve selecionar uma opção do Dropdown com sucesso', async () => {
        const opcaoDropdown = 'Appium is awesome';
        
        await FormPage.selectDropdownOption(opcaoDropdown);
        
        const isOpcaoVisivel = await FormPage.verificarOpcaoSelecionada(opcaoDropdown);
        await expect(isOpcaoVisivel).toBe(true);
    });

    it('Deve exibir o alerta correto ao clicar no botão Active e permitir fechá-lo', async () => {
        await FormPage.clicarActiveButton();
        
        const textoAlerta = await FormPage.obterTextoAlert();
        await expect(textoAlerta).toEqual('This button is active');
        
        await FormPage.fecharAlert(); 
    });
});