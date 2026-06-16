class DragPage {
    // Botão do menu inferior para acessar a tela
    get dragMenuButton() { return $('~Drag'); }

    async abrirMenuDrag() {
        await this.dragMenuButton.waitForDisplayed({ timeout: 5000 });
        await this.dragMenuButton.click();
    }

    /**
     * Método utilitário para mover qualquer elemento usando coordenadas.
     * Isola a complexidade do driver.action do meio do seu teste.
     */
    async arrastarElemento(startX, startY, endX, endY) {
        await driver.action('pointer')
            .move({ duration: 0, x: startX, y: startY })
            .down({ button: 0 })
            .move({ duration: 1000, x: endX, y: endY })
            .up({ button: 0 })
            .perform();
    }

    // Concentra a sequência de movimentos que você gravou
    async resolverDesafioDrag() {
        // Movimento 1
        await this.arrastarElemento(224, 1753, 319, 891);
        // Movimento 2
        await this.arrastarElemento(399, 1781, 779, 1126);
        // Movimento 3
        await this.arrastarElemento(719, 1729, 523, 655);
        // Movimento 4
        await this.arrastarElemento(879, 1693, 519, 1146);
        // Movimento 5
        await this.arrastarElemento(260, 1893, 727, 918);
        // Movimento 6
        await this.arrastarElemento(399, 1889, 547, 847);
        // Movimento 7
        await this.arrastarElemento(531, 1769, 755, 683);
        // Movimento 8
        await this.arrastarElemento(631, 1917, 331, 707);
        // Movimento 9
        await this.arrastarElemento(759, 1941, 264, 1114);
    }
}

export default new DragPage();