# 📱 Automação Mobile Android com WebdriverIO & Appium

Este repositório contém o projeto prático de automação de testes mobile desenvolvido para o módulo de testes de aplicativos Android da **EBAC (Escola Britânica de Artes Criativas e Tecnologia)**. 

O objetivo do projeto é validar fluxos críticos do aplicativo demonstrativo **WebdriverIO Native Demo App**, aplicando padrões de arquitetura e boas práticas de engenharia de QA.

---

## 🎯 Cenários Automatizados

A suíte de testes cobre as principais interações e componentes nativos do aplicativo:

* **Autenticação (Login):** Validação de preenchimento de campos, envio de formulário e captura de alertas nativos do sistema.
* **Formulários (Forms):** Interação com campos de texto em tempo real, componentes de *Switch*, seleção dinâmica de opções em *Dropdowns* e validação de botões ativos.
* **Gestos e Telas de Captura (Swipe & Drag):** Implementação de interações avançadas de ponteiro (`driver.action`) para simular arrastos de tela (*Swipes*) e mecânicas de arrastar e soltar (*Drag and Drop*).

---

## 🛠️ Tecnologias e Arquitetura

O projeto foi construído utilizando as ferramentas mais modernas do ecossistema de automação:

* **WebdriverIO v8:** Framework principal de testes.
* **Appium v2.x:** Servidor de automação mobile rodando com o driver **UiAutomator2**.
* **Design Pattern (Page Objects):** Estrutura de código dividida entre lógica de mapeamento de telas (`pages/`) e especificações de testes (`specs/`), garantindo reuso e fácil manutenção.
* **Isolamento de Estado:** Configuração de hooks (`afterEach`) para reiniciar o aplicativo entre os cenários, mitigando testes falsos-positivos (*flaky tests*).

---

## 📁 Estrutura do Projeto

```text
├── app/                  # Pasta local contendo o app.apk (configurada no .gitignore)
├── test/
│   ├── page/             # Classes contendo seletores e métodos de ação (Page Objects)
│   │   ├── login.page.js
│   │   ├── form.page.js
│   │   └── drag.page.js
│   └── specs/            # Arquivos de testes modulares e focados
│       ├── login.spec.js
│       ├── forms.spec.js
│       └── drag.spec.js
├── .gitignore            # Filtro para evitar o envio de binários pesados e node_modules
├── package.json          # Gerenciador de dependências e scripts de execução
└── wdio.conf.js          # Arquivo central de configuração do WebdriverIO e Capabilities