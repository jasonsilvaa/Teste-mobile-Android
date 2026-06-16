export const config = {
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',

    // Configurações de rede forçadas para manter a estabilidade da sessão
    protocol: 'http',
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',

    // ==================
    // Specify Test Files
    // ==================
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [],

    // ============
    // Capabilities
    // ============
    maxInstances: 1, 
    capabilities: [
        {
            // Foco exclusivo no teste do Aplicativo Nativo (APK) que funcionou perfeitamente
            platformName: 'Android',
            'appium:deviceName': 'nightwatch-android-11',
            'appium:platformVersion': '11.0',
            'appium:automationName': 'UiAutomator2',
            'appium:app': 'Aplicacao/app.apk',
            'appium:chromedriverAutodownload': true,
            'appium:chromedriverExecutable': '/Users/jasonsilva/Documents/App/chromedriver-mobile/chromedriver'
        }
    ],

    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    // Serviços adicionais
    services: ['appium'],

    // Framework de Testes
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};