# QA Automation Framework - Monorepo

## 📋 Descrição do Projeto

Monorepo completo de automação de testes contendo:
- **Testes de API** com Playwright + TypeScript
- **Testes E2E** com Cucumber + Cypress + JavaScript
- **Testes de Performance** com K6 + JavaScript
- **Testes Mobile** com Appium + JavaScript
- **CI/CD** com GitHub Actions

## 🏗️ Arquitetura e Estrutura de Pastas

```
qa-automation-framework/
├── .github/
│   └── workflows/
│       ├── api-tests.yml
│       ├── e2e-tests.yml
│       ├── mobile-tests.yml
│       ├── performance-tests.yml
│       └── all-tests.yml
├── api-tests/
│   ├── tests/
│   │   ├── products.spec.ts
│   │   ├── users.spec.ts
│   │   └── carts.spec.ts
│   ├── config/
│   │   └── api.config.ts
│   ├── utils/
│   │   └── helpers.ts
│   ├── playwright.config.ts
│   └── package.json
├── e2e-tests/
│   ├── cypress/
│   │   ├── e2e/
│   │   │   ├── features/
│   │   │   │   ├── login.feature
│   │   │   │   └── checkout.feature
│   │   │   └── step_definitions/
│   │   │       ├── login.steps.js
│   │   │       └── checkout.steps.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── ProductsPage.js
│   │   │   └── CheckoutPage.js
│   │   ├── support/
│   │   │   ├── commands.js
│   │   │   └── e2e.js
│   │   └── fixtures/
│   │       └── users.json
│   ├── cypress.config.js
│   └── package.json
├── performance-tests/
│   ├── tests/
│   │   └── api-load-test.js
│   ├── config/
│   │   └── k6.config.js
│   └── package.json
├── mobile-tests/
│   ├── tests/
│   │   ├── login.test.js
│   │   └── form.test.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   └── FormPage.js
│   ├── config/
│   │   └── appium.config.js
│   ├── utils/
│   │   └── helpers.js
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Versões Utilizadas

### Ferramentas Principais
- **Node.js**: v20.x LTS
- **npm**: v10.x

### Dependências por Módulo

#### API Tests
- **Playwright**: Latest stable (instalado via `npm init playwright@latest`)
- **TypeScript**: Latest stable

#### E2E Tests
- **Cypress**: Latest stable (instalado via `npm install cypress --save-dev`)
- **Cucumber**: @badeball/cypress-cucumber-preprocessor
- **Cucumber HTML Reporter**: Latest stable

#### Performance Tests
- **K6**: Latest stable (instalado via script)

#### Mobile Tests
- **Appium**: Latest stable v2.x
- **WebdriverIO**: Latest stable

## 📦 Instalação

### Pré-requisitos

1. **Node.js e npm**
   ```bash
   # Verifique se já possui instalado
   node --version
   npm --version
   
   # Se não tiver, baixe em: https://nodejs.org/
   ```

2. **Git**
   ```bash
   git --version
   ```

3. **Java JDK** (para testes mobile - Android)
   ```bash
   # Baixe em: https://www.oracle.com/java/technologies/downloads/
   java -version
   ```

4. **Android Studio** (para testes mobile)
   - Baixe em: https://developer.android.com/studio
   - Configure ANDROID_HOME nas variáveis de ambiente

### Instalação do Projeto

1. **Clone o repositório**
   ```bash
   git clone <seu-repositorio>
   cd qa-automation-framework
   ```

2. **Instale as dependências do projeto raiz**
   ```bash
   npm install
   ```

3. **Instale as dependências dos módulos de API**
   ```bash
   cd api-tests
   npm init playwright@latest
   # Aceite as configurações padrão
   # Selecione TypeScript
   # Instale browsers
   
   npm install --save-dev @typescript-eslint/eslint-plugin @typescript-eslint/parser
   cd ..
   ```

4. **Instale as dependências dos módulos E2E**
   ```bash
   cd e2e-tests
   npm install cypress --save-dev
   npm install --save-dev @badeball/cypress-cucumber-preprocessor
   npm install --save-dev @bahmutov/cypress-esbuild-preprocessor
   npm install --save-dev multiple-cucumber-html-reporter
   cd ..
   ```

5. **Instale K6 para testes de performance**
   
   **Windows:**
   ```bash
   # Usando Chocolatey
   choco install k6
   
   # Ou baixe em: https://k6.io/docs/get-started/installation/
   ```
   
   **macOS:**
   ```bash
   brew install k6
   ```
   
   **Linux:**
   ```bash
   sudo gpg -k
   sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
   echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
   sudo apt-get update
   sudo apt-get install k6
   ```

6. **Instale Appium e dependências mobile**
   ```bash
   cd mobile-tests
   npm install --save-dev appium
   npm install --save-dev @wdio/cli
   npm install --save-dev webdriverio
   npm install --save-dev @wdio/local-runner
   npm install --save-dev @wdio/mocha-framework
   npm install --save-dev @wdio/spec-reporter
   
   # Instale drivers do Appium
   npx appium driver install uiautomator2
   cd ..
   ```

7. **Baixe o APK de teste (Sauce Labs Demo App)**
   ```bash
   # Crie a pasta para APKs
   mkdir -p mobile-tests/apps
   
   # Baixe o APK
   # https://github.com/saucelabs/sample-app-mobile/releases
   # Salve em mobile-tests/apps/SauceLabs.apk
   ```

## 🚀 Como Executar os Testes

### Testes de API (Playwright + TypeScript)

```bash
# Entre na pasta de testes de API
cd api-tests

# Execute todos os testes
npm test

# Execute testes específicos
npx playwright test tests/products.spec.ts

# Execute em modo headless
npx playwright test --headed

# Execute com UI mode
npx playwright test --ui
```

### Testes E2E (Cucumber + Cypress)

```bash
# Entre na pasta de testes E2E
cd e2e-tests

# Abra o Cypress UI
npm run cypress:open

# Execute todos os testes em headless
npm test

# Execute feature específica
npx cypress run --spec "cypress/e2e/features/login.feature"

# Gere relatório HTML
npm run test:report
```

### Testes de Performance (K6)

```bash
# Entre na pasta de testes de performance
cd performance-tests

# Execute teste de carga
npm test

# Execute com configurações customizadas
k6 run --vus 500 --duration 5m tests/api-load-test.js

# Execute e gere relatório HTML
npm run test:report
```

### Testes Mobile (Appium)

**Pré-requisitos:**
1. Tenha um emulador Android rodando ou dispositivo conectado
2. Verifique se o Appium está funcionando: `npx appium`

```bash
# Inicie o Appium Server em um terminal
cd mobile-tests
npx appium

# Em outro terminal, execute os testes
cd mobile-tests
npm test

# Execute teste específico
npx mocha tests/login.test.js

# Verifique dispositivos conectados
adb devices
```

## 🔄 CI/CD - GitHub Actions

### Configuração no GitHub

1. **Adicione Secrets no GitHub** (se necessário)
   - Vá em: Settings → Secrets and variables → Actions
   - Adicione variáveis necessárias (se houver)

2. **Workflows Disponíveis**

   Os workflows estão em `.github/workflows/`:
   
   - `api-tests.yml` - Executa testes de API
   - `e2e-tests.yml` - Executa testes E2E
   - `mobile-tests.yml` - Executa testes Mobile
   - `performance-tests.yml` - Executa testes de Performance
   - `all-tests.yml` - Executa todos os testes

### Execução Manual no GitHub Actions

1. Vá até a aba **Actions** no seu repositório
2. Selecione o workflow que deseja executar
3. Clique em **Run workflow**
4. Selecione a branch e clique em **Run workflow**

### Execução Automática

Os testes serão executados automaticamente:
- **Após cada push** para as branches `main` ou `develop`
- **Após cada Pull Request**

### Visualizar Relatórios no GitHub Actions

1. Acesse a aba **Actions**
2. Clique na execução desejada
3. Na seção **Artifacts**, baixe os relatórios gerados:
   - `e2e-test-report` (Cucumber HTML Report)
   - `performance-test-report` (K6 HTML Report)
   - `mobile-test-report` (logs e evidências)

## 📊 Relatórios

### E2E Tests - Cucumber HTML Report
```bash
cd e2e-tests
npm run test:report
# O relatório estará em: cucumber-reports/index.html
```

### Performance Tests - K6 HTML Report
```bash
cd performance-tests
npm run test:report
# O relatório estará em: reports/summary.html
```

## 🔧 Configurações Personalizadas

### Alterar API Base URL (API Tests)
Edite: `api-tests/config/api.config.ts`

### Alterar Site E2E
Edite: `e2e-tests/cypress.config.js`

### Alterar Configurações de Carga (K6)
Edite: `performance-tests/config/k6.config.js`

### Alterar Configurações Mobile
Edite: `mobile-tests/config/appium.config.js`

## 🐛 Troubleshooting

### Problema: Playwright não encontra browsers
```bash
cd api-tests
npx playwright install
```

### Problema: Appium não conecta ao dispositivo
```bash
# Verifique se o dispositivo está conectado
adb devices

# Reinicie o ADB
adb kill-server
adb start-server
```

### Problema: K6 não instalado
Verifique a instalação seguindo as instruções específicas do seu SO na seção de instalação.

### Problema: Cypress não abre
```bash
cd e2e-tests
npx cypress verify
npx cypress cache clear
npm install cypress --save-dev
```

## 📝 Boas Práticas Implementadas

- ✅ Page Object Model (POM) para E2E e Mobile
- ✅ Separação de responsabilidades
- ✅ Testes positivos e negativos
- ✅ Tratamento de erros
- ✅ Configurações externalizadas
- ✅ Relatórios detalhados
- ✅ CI/CD integrado
- ✅ Code review via Pull Requests

## 🤝 Contribuindo

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto foi desenvolvido para fins de avaliação técnica.

## 👤 Autor

Desenvolvido como parte do processo seletivo para QA Senior.

---

**Nota:** Este é um projeto de demonstração que segue as melhores práticas da indústria e está preparado para ambientes de produção.