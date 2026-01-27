#!/bin/bash

echo "🚀 QA Automation Framework - Setup Script"
echo "=========================================="

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "\n${YELLOW}[1/4] Checking Node.js...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js ${NODE_VERSION} installed${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js v20.x first.${NC}"
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm ${NPM_VERSION} installed${NC}"
else
    echo -e "${RED}✗ npm not found. Please install npm.${NC}"
    exit 1
fi

# Install dependencies
echo -e "\n${YELLOW}[2/4] Installing dependencies...${NC}"
echo "Installing root dependencies..."
npm install

echo "Installing API tests dependencies..."
cd api-tests && npm install && cd ..

echo "Installing E2E tests dependencies..."
cd e2e-tests && npm install && cd ..

echo "Installing Performance tests dependencies..."
cd performance-tests && npm install && cd ..

echo "Installing Mobile tests dependencies..."
cd mobile-tests && npm install && cd ..

echo -e "${GREEN}✓ All dependencies installed${NC}"

# Install Playwright browsers
echo -e "\n${YELLOW}[3/5] Installing Playwright browsers...${NC}"
cd api-tests && npx playwright install && cd ..
echo -e "${GREEN}✓ Playwright browsers installed${NC}"

# Configure environment files
echo -e "\n${YELLOW}[4/5] Configuring environment files...${NC}"

if [ -f "api-tests/.env.example" ] && [ ! -f "api-tests/.env" ]; then
    cp api-tests/.env.example api-tests/.env
    echo -e "${GREEN}✓ api-tests/.env created from .env.example${NC}"
else
    echo -e "${YELLOW}⚠ api-tests/.env already exists or .env.example not found${NC}"
fi

if [ -f "e2e-tests/.env.example" ] && [ ! -f "e2e-tests/.env" ]; then
    cp e2e-tests/.env.example e2e-tests/.env
    echo -e "${GREEN}✓ e2e-tests/.env created from .env.example${NC}"
else
    echo -e "${YELLOW}⚠ e2e-tests/.env already exists or .env.example not found${NC}"
fi

echo -e "${GREEN}✓ Environment files configured${NC}"

# Check K6
echo -e "\n${YELLOW}[5/5] Checking K6...${NC}"
if command -v k6 &> /dev/null; then
    K6_VERSION=$(k6 version 2>&1 | head -n 1)
    echo -e "${GREEN}✓ K6 installed: ${K6_VERSION}${NC}"
else
    echo -e "${YELLOW}⚠ K6 not found. Install it manually for performance tests:${NC}"
    echo ""
    echo "  📚 Installation Guide: https://k6.io/docs/getting-started/installation/"
    echo ""
    echo "  Linux (Ubuntu/Debian):"
    echo "    sudo gpg -k"
    echo "    sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg \\"
    echo "        --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69"
    echo "    echo \"deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main\" | \\"
    echo "        sudo tee /etc/apt/sources.list.d/k6.list"
    echo "    sudo apt-get update && sudo apt-get install k6"
    echo ""
    echo "  macOS:"
    echo "    brew install k6"
    echo ""
    echo "  Windows:"
    echo "    winget install k6 --source winget"
    echo "    # or: choco install k6"
fi

echo -e "\n${GREEN}=========================================="
echo "✓ Setup complete!"
echo "==========================================${NC}"
echo ""
echo "Quick start commands:"
echo "  ${GREEN}npm run test:api${NC}         - Run API tests"
echo "  ${GREEN}npm run test:e2e${NC}         - Run E2E tests"
echo "  ${GREEN}npm run test:performance${NC} - Run Performance tests"
echo "  ${GREEN}npm run test:mobile${NC}      - Run Mobile tests (requires emulator)"
echo ""
echo "For more information, see README.md"
