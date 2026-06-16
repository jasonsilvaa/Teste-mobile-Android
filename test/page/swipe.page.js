class SwipePage {
    // Seletor para identificar que chegamos na tela de Swipe/Drag
    get swipeMenuButton() { return $('~Swipe'); }
    get dragMenuButton() { return $('~Drag'); }

    async abrirMenuSwipe() {
        await this.swipeMenuButton.waitForDisplayed({ timeout: 5000 });
        await this.swipeMenuButton.click();
    }

    // Encapsulando a lógica de arrastar para a esquerda (Swipe Left)
    async swipeLeft() {
        await driver.action('pointer')
            .move({ duration: 0, x: 998, y: 1482 })
            .down({ button: 0 })
            .move({ duration: 1000, x: 132, y: 1454 })
            .up({ button: 0 })
            .perform();
    }

    // Encapsulando a lógica de rolar para baixo (Scroll Down)
    async scrollDown() {
        await driver.action('pointer')
            .move({ duration: 0, x: 567, y: 1701 })
            .down({ button: 0 })
            .move({ duration: 1000, x: 595, y: 599 })
            .up({ button: 0 })
            .perform();
    }
}

export default new SwipePage();