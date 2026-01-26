# 📄 GitHub Pages Setup Guide

Este guia explica como habilitar o GitHub Pages para visualizar os relatórios de testes automatizados.

## 🚀 Configuração

### Passo 1: Habilitar GitHub Pages no Repositório

1. Acesse o repositório no GitHub
2. Vá em **Settings** (Configurações)
3. No menu lateral, clique em **Pages**
4. Em **Source** (Fonte), selecione:
   - **Source**: `GitHub Actions`
5. Clique em **Save** (Salvar)

### Passo 2: Executar o Workflow

Após a configuração, o GitHub Pages será automaticamente atualizado sempre que o workflow `QA CI Pipeline` for concluído.

Para forçar uma atualização manual:

1. Vá em **Actions**
2. Execute o workflow **QA CI Pipeline**
3. Aguarde a conclusão
4. O workflow **Deploy Test Reports to GitHub Pages** será executado automaticamente

## 🌐 Acessando os Relatórios

Após o deploy, você pode acessar os relatórios em:

```
https://<seu-usuario>.github.io/<nome-do-repositorio>/
```

Exemplo:
```
https://rodrigo.github.io/qa-automation-framework/
```

## 📊 Estrutura dos Relatórios

A página inicial (`index.html`) permite navegar entre os diferentes relatórios:

- **🔌 API Tests**: Relatórios do Playwright para testes de API
- **🌐 E2E Tests**: Relatórios do Cypress/Cucumber para testes E2E
- **⚡ Performance**: Relatórios do K6 para testes de carga
- **📱 Mobile Tests**: Relatórios do Appium para testes mobile

## 🔧 Como Funciona

1. O workflow `QA CI Pipeline` executa os testes e salva os relatórios como artefatos
2. Quando o workflow é concluído (com sucesso ou falha), o workflow `Deploy Test Reports to GitHub Pages` é acionado
3. Os artefatos são baixados e organizados em pastas
4. Uma página HTML de navegação é criada
5. Tudo é publicado no GitHub Pages

## ⚠️ Observações

- Os relatórios são atualizados a cada execução do workflow
- Se um tipo de teste não foi executado, o card correspondente ficará desabilitado
- Os artefatos têm retenção de 30 dias no GitHub Actions
- O GitHub Pages é atualizado automaticamente, sem necessidade de intervenção manual

## 🛠️ Troubleshooting

### Os relatórios não aparecem

1. Verifique se o GitHub Pages está habilitado corretamente
2. Confirme que o workflow `Deploy Test Reports to GitHub Pages` foi executado com sucesso
3. Aguarde alguns minutos para a propagação do deploy

### Um relatório específico não está disponível

- Verifique se o teste correspondente foi executado no workflow
- Confira os logs do job de deploy para ver se houve erros ao copiar os artefatos

### Erro de permissão

Certifique-se de que as permissões do workflow estão corretas:
- `contents: read`
- `pages: write`
- `id-token: write`

## 📝 Customização

Você pode personalizar a página inicial editando o arquivo `.github/workflows/deploy-reports.yml` na seção "Create index page".
