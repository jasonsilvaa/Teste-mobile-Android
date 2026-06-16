import DragPage from '../page/drag.page.js';

describe('Funcionalidade: Tela de Drag and Drop', () => {

    beforeEach(async () => {
        await DragPage.abrirMenuDrag();
    });

    it('Deve completar o desafio de arrastar e soltar os elementos com sucesso', async () => {
        // Executa a sequência de 9 movimentos que você mapeou
        await DragPage.resolverDesafioDrag();

        // Dica de asserção para a EBAC: Quando você completa o puzzle do WDIO, 
        // uma tela de "Congratulations" ou um botão de "Retry" aparece.
        // Você pode mapear esse elemento e validar aqui:
        // const telaSucesso = await $('~your-success-element-id');
        // await expect(telaSucesso).toBeDisplayed();
    });
});