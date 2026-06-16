import SwipePage from '../page/swipe.page.js';

describe('Funcionalidade: Demonstração de Gestos (Swipe)', () => {
    
    beforeEach(async () => {
        await SwipePage.abrirMenuSwipe();
    });

    it('Deve realizar o swipe para a esquerda com sucesso', async () => {
        // Executa o gesto que você gravou no Appium Inspector
        await SwipePage.swipeLeft();
        
        // Dica: Adicione uma validação (expect) aqui de algum elemento 
        // que só aparece após o swipe para garantir que funcionou!
    });

    it('Deve rolar a tela para baixo', async () => {
        await SwipePage.scrollDown();
    });
});