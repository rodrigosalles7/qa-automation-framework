#!/bin/bash

# Script de Setup para Testes Mobile
# Uso: ./setup.sh

set -e

echo "🚀 Iniciando setup dos testes mobile..."
echo ""

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Função para verificar comandos
check_command() {
    if command -v $1 &> /dev/null; then
        echo -e "${GREEN}✓${NC} $1 está instalado"
        return 0
    else
        echo -e "${RED}✗${NC} $1 não está instalado"
        return 1
    fi
}

# Função para verificar variável de ambiente
check_env() {
    if [ -z "${!1}" ]; then
        echo -e "${RED}✗${NC} $1 não está configurado"
        return 1
    else
        echo -e "${GREEN}✓${NC} $1 = ${!1}"
        return 0
    fi
}

echo "📋 Verificando pré-requisitos..."
echo ""

# Verificar Node.js
if check_command node; then
    NODE_VERSION=$(node --version)
    echo "  Versão: $NODE_VERSION"
else
    echo -e "${YELLOW}⚠${NC}  Instale Node.js: https://nodejs.org/"
    exit 1
fi
echo ""

# Verificar npm
check_command npm || exit 1
echo ""

# Verificar Java
if check_command java; then
    JAVA_VERSION=$(java -version 2>&1 | head -n 1)
    echo "  $JAVA_VERSION"
else
    echo -e "${YELLOW}⚠${NC}  Instale Java JDK: https://adoptium.net/"
    exit 1
fi
echo ""

# Verificar ANDROID_HOME
echo "🤖 Verificando Android SDK..."
if check_env ANDROID_HOME; then
    if [ -d "$ANDROID_HOME" ]; then
        echo -e "${GREEN}✓${NC} Diretório Android SDK existe"
    else
        echo -e "${RED}✗${NC} Diretório Android SDK não encontrado"
        exit 1
    fi
else
    echo -e "${YELLOW}⚠${NC}  Configure ANDROID_HOME"
    echo "  export ANDROID_HOME=/path/to/android/sdk"
    exit 1
fi
echo ""

# Verificar ADB
if check_command adb; then
    ADB_VERSION=$(adb --version | head -n 1)
    echo "  $ADB_VERSION"
else
    echo -e "${YELLOW}⚠${NC}  ADB não encontrado. Adicione ao PATH:"
    echo "  export PATH=\$PATH:\$ANDROID_HOME/platform-tools"
    exit 1
fi
echo ""

# Verificar emulator
check_command emulator || echo -e "${YELLOW}⚠${NC}  Emulator não encontrado (opcional)"
echo ""

# Instalar dependências npm
echo "📦 Instalando dependências npm..."
npm install
echo -e "${GREEN}✓${NC} Dependências instaladas"
echo ""

# Instalar Appium drivers
echo "🔧 Instalando drivers do Appium..."
npx appium driver install uiautomator2
echo -e "${GREEN}✓${NC} Driver UiAutomator2 instalado"
echo ""

# Verificar APK
echo "📱 Verificando APK..."
if [ -f "apps/SauceLabs.apk" ]; then
    echo -e "${GREEN}✓${NC} APK encontrado"
else
    echo -e "${YELLOW}⚠${NC}  APK não encontrado"
    echo "  Criando diretório apps..."
    mkdir -p apps
    
    echo "  Deseja baixar o APK agora? (s/n)"
    read -r response
    if [[ "$response" =~ ^([sS][iI][mM]|[sS])$ ]]; then
        echo "  Baixando APK..."
        curl -L -o apps/SauceLabs.apk https://github.com/saucelabs/sample-app-mobile/releases/download/2.7.1/Android.SauceLabs.Mobile.Sample.app.2.7.1.apk
        echo -e "${GREEN}✓${NC} APK baixado com sucesso"
    else
        echo -e "${YELLOW}⚠${NC}  Baixe manualmente:"
        echo "  https://github.com/saucelabs/sample-app-mobile/releases/latest"
        echo "  Salve em: apps/SauceLabs.apk"
    fi
fi
echo ""

# Verificar dispositivos conectados
echo "📱 Verificando dispositivos Android..."
DEVICES=$(adb devices | grep -w "device" | wc -l)
if [ $DEVICES -gt 0 ]; then
    echo -e "${GREEN}✓${NC} $DEVICES dispositivo(s) conectado(s)"
    adb devices
else
    echo -e "${YELLOW}⚠${NC}  Nenhum dispositivo conectado"
    echo "  Inicie um emulador ou conecte um dispositivo físico"
fi
echo ""

# Verificar se Appium está rodando
echo "🔍 Verificando servidor Appium..."
if lsof -i :4723 &> /dev/null; then
    echo -e "${GREEN}✓${NC} Servidor Appium está rodando"
else
    echo -e "${YELLOW}⚠${NC}  Servidor Appium não está rodando"
    echo "  Inicie com: npx appium"
fi
echo ""

# Resumo
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Setup completo!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 Próximos passos:"
echo ""
echo "1. Inicie o emulador (se não estiver rodando):"
echo "   emulator -avd Pixel_5_API_30"
echo ""
echo "2. Inicie o servidor Appium em um terminal:"
echo "   npx appium"
echo ""
echo "3. Execute os testes em outro terminal:"
echo "   npm test"
echo ""
echo "📚 Documentação completa: README.md"
echo ""