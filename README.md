# 🧪 QA Automation Framework - Monorepo

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-v20.x-green?logo=node.js)
![Playwright](https://img.shields.io/badge/Playwright-1.57.0-45ba4b?logo=playwright)
![Cypress](https://img.shields.io/badge/Cypress-15.9.0-17202C?logo=cypress)
![K6](https://img.shields.io/badge/K6-Latest-7D64FF?logo=k6)
![Appium](https://img.shields.io/badge/Appium-3.1.2-EE376D?logo=appium)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)
![Security](https://img.shields.io/badge/Security-Dependabot-blue?logo=github)

**A complete test automation monorepo featuring API, E2E, Performance, and Mobile testing**

[Getting Started](#-getting-started) •
[API Tests](#-api-tests) •
[E2E Tests](#-e2e-tests) •
[Performance Tests](#-performance-tests) •
[Mobile Tests](#-mobile-tests) •
[Reports](#-reports)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Technologies & Versions](#-technologies--versions)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Quick Installation (Script)](#quick-installation-script)
  - [Manual Installation](#manual-installation)
- [API Tests](#-api-tests)
- [E2E Tests](#-e2e-tests)
- [Performance Tests](#-performance-tests)
- [Mobile Tests](#-mobile-tests)
- [Reports](#-reports)
- [CI/CD Pipeline](#-cicd-pipeline)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## 🌟 Overview

This monorepo contains a comprehensive test automation framework designed for modern software quality assurance. It includes:

| Test Type | Framework | Language | Target Application |
|-----------|-----------|----------|-------------------|
| **API Tests** | Playwright | TypeScript | [FakeStore API](https://fakestoreapi.com) |
| **E2E Tests** | Cypress + Cucumber | JavaScript | [Sauce Demo](https://www.saucedemo.com) |
| **Performance Tests** | K6 | JavaScript | [JSONPlaceholder API](https://jsonplaceholder.typicode.com) |
| **Mobile Tests** | Appium + WebdriverIO | JavaScript | [Sauce Labs Mobile App](https://github.com/saucelabs/sample-app-mobile) |

### Key Features

- ✅ **Full Test Coverage** - API, E2E, Performance, and Mobile testing
- ✅ **Centralized Configuration** - All settings managed via environment variables
- ✅ **Zero Hardcoded Values** - Complete externalization of configuration
- ✅ **Type-Safe Configuration** - TypeScript validation for API tests
- ✅ **Multi-Environment Support** - Dev, Staging, and Production configurations
- ✅ **HTML Reports** - Beautiful reports for all test types
- ✅ **Page Object Model** - Clean architecture for E2E and Mobile tests
- ✅ **BDD with Cucumber** - Human-readable test scenarios
- ✅ **CI/CD Integration** - GitHub Actions workflows with environment variables
- ✅ **Mock API Support** - Tests work in CI environments with blocked APIs
- ✅ **Cross-Browser Testing** - Chrome, Firefox, Edge, Webkit support
- ✅ **Mobile Viewport Testing** - Desktop and mobile viewport configurations
- ✅ **Security Automation** - Dependabot and security audits configured

---

## 🔧 Technologies & Versions

### Core Tools

| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | v20.x LTS | Runtime environment |
| **npm** | v10.x | Package manager |

### API Testing Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **Playwright** | 1.57.0 | API testing framework |
| **TypeScript** | 5.x | Programming language |
| **@types/node** | 22.19.7 | Node.js type definitions |
| **dotenv** | Latest | Environment variables management |

### E2E Testing Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **Cypress** | 15.9.0 | E2E testing framework |
| **@badeball/cypress-cucumber-preprocessor** | 24.0.0 | Cucumber integration |
| **@bahmutov/cypress-esbuild-preprocessor** | 2.2.8 | Fast bundling |
| **multiple-cucumber-html-reporter** | 3.9.3 | HTML report generation |
| **dotenv** | Latest | Environment variables management |

### Performance Testing Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **K6** | Latest | Load testing tool |
| **k6-html-reporter** | 1.0.5 | HTML report generation |

> **Note:** K6 must be installed globally on your system. The version shown is always the latest stable release. Visit [k6.io](https://k6.io/docs/getting-started/installation/) for installation instructions.

### Mobile Testing Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **Appium** | 2.11.5 | Mobile automation server |
| **appium-uiautomator2-driver** | 3.8.1 | Android automation |
| **WebdriverIO** | 9.2.8 | Test framework |
| **@wdio/cli** | 9.2.8 | WebdriverIO CLI |
| **@wdio/mocha-framework** | 9.2.8 | Mocha integration |
| **@wdio/spec-reporter** | 9.2.8 | Console reporter |
| **@wdio/json-reporter** | 9.2.8 | JSON reporter |
| **@wdio/junit-reporter** | 9.2.8 | JUnit reporter |
| **@wdio/appium-service** | 9.2.8 | Appium service integration |
| **@wdio/local-runner** | 9.2.8 | Local test runner |
| **Mocha** | 11.7.5 | Test runner |
| **Chai** | 4.3.10 | Assertion library |

---

## 📁 Project Structure

```
qa-automation-framework/
├── 📁 .github/
│   └── workflows/
│       ├── qa-ci.yml              # Main CI pipeline
│       └── deploy-reports.yml     # Reports deployment
│
├── 📁 api-tests/                  # API Testing Module
│   ├── tests/
│   │   ├── products.spec.ts       # Products API tests
│   │   ├── users.spec.ts          # Users API tests
│   │   ├── carts.spec.ts          # Carts API tests
│   │   └── fixtures/
│   │       └── mockable-request.fixture.ts
│   ├── config/
│   │   ├── env.config.ts          # Centralized environment configuration
│   │   └── api.config.ts          # API configuration (uses env.config.ts)
│   ├── mocks/
│   │   └── data.ts                # Mock data for CI
│   ├── utils/
│   │   └── helpers.ts             # Utility functions
│   ├── .env                       # Environment variables (21 variables)
│   ├── .env.example               # Environment variables template
│   ├── playwright.config.ts       # Playwright configuration (uses env.config.ts)
│   └── package.json
│
├── 📁 e2e-tests/                  # E2E Testing Module
│   ├── cypress/
│   │   ├── e2e/
│   │   │   ├── features/          # Cucumber feature files
│   │   │   │   ├── login.feature
│   │   │   │   └── checkout.feature
│   │   │   └── step_definitions/  # Step implementations
│   │   │       ├── login.steps.js
│   │   │       └── checkout.steps.js
│   │   ├── pages/                 # Page Object Model
│   │   │   ├── LoginPage.js
│   │   │   ├── ProductsPage.js
│   │   │   └── CheckoutPage.js
│   │   ├── locators/              # Element locators
│   │   └── support/               # Support files
│   ├── config/
│   │   └── env.config.js          # Centralized environment configuration
│   ├── cucumber-reports/          # Generated reports
│   ├── .env                       # Environment variables (29 variables)
│   ├── .env.example               # Environment variables template
│   ├── cypress.config.js          # Cypress configuration (uses env.config.js)
│   ├── generate-report.js         # Report generator (uses env.config.js)
│   └── package.json
│
├── 📁 performance-tests/          # Performance Testing Module
│   ├── tests/
│   │   ├── load-test.js           # K6 load test script
│   │   └── summary.html           # HTML report
│   └── LOAD_TEST_REPORT.md        # Test report documentation
│
├── 📁 mobile-tests/               # Mobile Testing Module
│   ├── tests/
│   │   ├── login.test.js          # Login test cases
│   │   └── form.test.js           # Form test cases
│   ├── pages/                     # Page Object Model
│   │   ├── LoginPage.js
│   │   ├── ProductsPage.js
│   │   └── CheckoutPage.js
│   ├── config/
│   │   └── appium.config.js       # Appium configuration
│   ├── apps/                      # Mobile app files (.apk)
│   ├── reports/                   # Test reports
│   ├── screenshots/               # Test screenshots
│   ├── wdio.conf.js               # WebdriverIO configuration
│   └── package.json
│
├── 📄 package.json                # Root package.json
├── 📄 README.md                   # This file
└── 📄 .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

| Requirement | Version | Required For |
|-------------|---------|--------------|
| **Node.js** | v20.x LTS | All tests |
| **npm** | v10.x | All tests |
| **Git** | Latest | Repository |
| **K6** | Latest | Performance tests |
| **Java JDK** | 11+ | Mobile tests |
| **Android Studio** | Latest | Mobile tests |

> **💡 Tip:** Always use the latest stable versions of these tools. Check for updates regularly:
> - **Node.js:** `node --version` → https://nodejs.org/
> - **K6:** `k6 version` → https://k6.io/docs/getting-started/installation/
> - **npm packages:** `npm outdated` (in each module folder)

---

### Quick Installation (Script)

For a quick setup, you can use the automated installation script:

#### Linux / macOS

```bash
# Clone the repository
git clone https://github.com/rodrigosalles7/qa-automation-framework.git
cd qa-automation-framework

# Make the script executable and run it
chmod +x setup.sh
./setup.sh
```

#### Windows (PowerShell)

```powershell
# Clone the repository
git clone https://github.com/rodrigosalles7/qa-automation-framework.git
cd qa-automation-framework

# Run the setup script
.\setup.ps1
```

> **Note:** See [Installation Scripts](#installation-scripts) section below for script contents.

---

### Manual Installation

#### Step 1: Install Node.js

<details>
<summary><b>🐧 Linux (Ubuntu/Debian)</b></summary>

```bash
# Update package list
sudo apt update

# Install Node.js v20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```

</details>

<details>
<summary><b>🍎 macOS</b></summary>

```bash
# Using Homebrew
brew install node@20

# Or download from https://nodejs.org/

# Verify installation
node --version
npm --version
```

</details>

<details>
<summary><b>🪟 Windows</b></summary>

1. Download Node.js v20.x from [https://nodejs.org/](https://nodejs.org/)
2. Run the installer
3. Open PowerShell and verify:

```powershell
node --version
npm --version
```

</details>

---

#### Step 2: Clone and Install Dependencies

```bash
# Clone the repository
git clone https://github.com/rodrigosalles7/qa-automation-framework.git
cd qa-automation-framework

# Install all dependencies (root + all modules)
npm run install:all

# Or install manually for each module:
npm install
cd api-tests && npm install && cd ..
cd e2e-tests && npm install && cd ..
cd performance-tests && npm install && cd ..
cd mobile-tests && npm install && cd ..
```

---

#### Step 3: Configure Environment Variables

This framework uses **centralized environment configuration** with **zero hardcoded values**. All settings are managed through `.env` files and accessed via `config/env.config` files.

```bash
# For API Tests (21 variables)
cd api-tests
cp .env.example .env
# Edit .env with your settings
cd ..

# For E2E Tests (29 variables)
cd e2e-tests
cp .env.example .env
# Edit .env with your settings
cd ..
```

### 🔑 Environment Variables Overview

#### API Tests (21 Variables - All prefixed with `API_`)

**Configuration Files:**
- `.env` - Environment variables (21 variables)
- `config/env.config.ts` - Centralized configuration with TypeScript validation
- `config/api.config.ts` - API-specific settings (imports from env.config.ts)
- `playwright.config.ts` - Playwright settings (imports from env.config.ts)

**Variable Categories:**

```dotenv
# Environment Selection
API_ENV=prod                           # Options: dev, hml, prod

# Base URLs (per environment)
API_BASE_URL_DEV=https://dev.fakestoreapi.com
API_BASE_URL_HML=https://hml.fakestoreapi.com
API_BASE_URL_PROD=https://fakestoreapi.com

# Browser Configuration
API_BROWSER=chromium                   # Options: chromium, firefox, webkit
API_HEADED=false                       # Run browser in headed mode
API_TIMEOUT=120000                     # Request timeout in milliseconds

# API Endpoints
API_ENDPOINT_PRODUCTS=/products
API_ENDPOINT_USERS=/users
API_ENDPOINT_CARTS=/carts

# Test Configuration
API_TEST_WORKERS=4                     # Number of parallel workers
API_TEST_RETRIES=2                     # Test retry count
API_TRACE_MODE=on-first-retry          # Options: on, off, retain-on-failure, on-first-retry
API_SCREENSHOT_MODE=only-on-failure    # Options: on, off, only-on-failure

# Report Settings
API_REPORT_OPEN=never                  # Options: always, never, on-failure
API_REPORT_FOLDER=playwright-report
API_REPORT_TITLE=API Test Results

# Mock API (for CI/CD)
API_MOCK_ENABLED=false                 # Enable mock API
```

#### E2E Tests (29 Variables - All prefixed with `E2E_`)

**Configuration Files:**
- `.env` - Environment variables (29 variables)
- `config/env.config.js` - Centralized configuration with validation
- `cypress.config.js` - Cypress settings (imports from env.config.js)
- `generate-report.js` - Report generator (imports from env.config.js)

**Variable Categories:**

```dotenv
# Environment Selection
E2E_ENV=prod                           # Options: dev, hml, prod

# Base URLs (per environment)
E2E_BASE_URL_DEV=https://dev.saucedemo.com
E2E_BASE_URL_HML=https://hml.saucedemo.com
E2E_BASE_URL_PROD=https://www.saucedemo.com

# Test Credentials
E2E_TEST_USERNAME=standard_user
E2E_TEST_PASSWORD=secret_sauce

# Browser Configuration
E2E_BROWSER=chrome                     # Options: chrome, firefox, edge, electron
E2E_HEADED=false                       # Run browser in headed mode

# Viewport Configuration
E2E_VIEWPORT_WIDTH=1920                # Desktop viewport width
E2E_VIEWPORT_HEIGHT=1080               # Desktop viewport height
E2E_VIEWPORT_MOBILE_WIDTH=375          # Mobile viewport width
E2E_VIEWPORT_MOBILE_HEIGHT=812         # Mobile viewport height

# Timeout Configuration
E2E_DEFAULT_COMMAND_TIMEOUT=10000      # Default command timeout
E2E_PAGE_LOAD_TIMEOUT=60000            # Page load timeout
E2E_REQUEST_TIMEOUT=30000              # API request timeout

# Test Execution
E2E_BASE_URL=https://www.saucedemo.com # Active base URL
E2E_VIDEO_RECORDING=true               # Record test videos
E2E_SCREENSHOT_ON_FAILURE=true         # Screenshot on test failure
E2E_RETRIES_OPEN_MODE=0                # Retries in interactive mode
E2E_RETRIES_RUN_MODE=2                 # Retries in headless mode

# Report Settings
E2E_REPORT_FOLDER=cucumber-reports     # Report output folder
E2E_REPORT_NAME=Cucumber Test Report   # Report title
E2E_REPORT_PAGE_TITLE=E2E Test Results # HTML page title
E2E_REPORT_DISPLAY_DURATION=true       # Show test duration
E2E_REPORT_CUSTOM_METADATA=true        # Include custom metadata

# Feature Flags
E2E_ENABLE_TAGS=true                   # Enable Cucumber tags
E2E_ENABLE_SCREENSHOTS=true            # Enable screenshots
E2E_CHROME_WEB_SECURITY=false          # Disable web security (testing only)
```

### 💡 Configuration Benefits

| Feature | Benefit |
|---------|----------|
| **Centralized Configuration** | Single source of truth for all settings |
| **No Hardcoded Values** | All values externalized to .env files |
| **Type-Safe (API)** | TypeScript validation prevents configuration errors |
| **Environment Switching** | Easy switching between dev/hml/prod |
| **VS Code Compatible** | Works with both CLI and VS Code test runner |
| **CI/CD Ready** | GitHub Actions integration with environment variables |
| **Prefixed Variables** | `API_` and `E2E_` prefixes prevent naming conflicts |
| **Default Values** | All variables have sensible defaults |
| **Validation** | Runtime validation catches invalid values early |

### 🔄 Environment Switching

Switch environments easily:

```bash
# Method 1: Update .env file
API_ENV=dev npm test

# Method 2: Inline environment variable
cd api-tests
API_ENV=dev npm test

# Method 3: Export for session
export API_ENV=dev
npm test
```

### 🎯 Configuration Architecture

```
API Tests Flow:
.env → config/env.config.ts → config/api.config.ts → playwright.config.ts → Tests
                           ↓
                    Type-Safe Validation

E2E Tests Flow:
.env → config/env.config.js → cypress.config.js → Tests
                          ↓           ↓
                     Validation   generate-report.js
```

---

#### Step 4: Install Playwright Browsers (API Tests)

```bash
cd api-tests
npx playwright install
cd ..
```

---

#### Step 5: Install K6 (Performance Tests)

<details>
<summary><b>🐧 Linux (Ubuntu/Debian)</b></summary>

```bash
# Add K6 repository
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg \
    --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | \
    sudo tee /etc/apt/sources.list.d/k6.list

# Install K6
sudo apt update
sudo apt install k6

# Verify installation
k6 version
```

</details>

<details>
<summary><b>🍎 macOS</b></summary>

```bash
# Using Homebrew
brew install k6

# Verify installation
k6 version
```

</details>

<details>
<summary><b>🪟 Windows</b></summary>

```powershell
# Using winget (recommended)
winget install k6 --source winget

# Or using Chocolatey
choco install k6

# Or download MSI installer
# Visit: https://github.com/grafana/k6/releases/latest

# Verify installation
k6 version
```

**Note:** After installation, restart your terminal for the PATH changes to take effect.

</details>

> 📚 **Official K6 Installation Guide:** https://k6.io/docs/getting-started/installation/
>
> For the most up-to-date installation instructions and alternative methods, always refer to the official K6 documentation.

---

#### Step 6: Setup for Mobile Tests (Optional)

<details>
<summary><b>🐧 Linux</b></summary>

```bash
# Install Java JDK
sudo apt install openjdk-11-jdk

# Set JAVA_HOME
echo 'export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64' >> ~/.bashrc
echo 'export PATH=$PATH:$JAVA_HOME/bin' >> ~/.bashrc
source ~/.bashrc

# Install Android Studio
# Download from: https://developer.android.com/studio
# Or use snap:
sudo snap install android-studio --classic

# After installing Android Studio, set ANDROID_HOME
echo 'export ANDROID_HOME=$HOME/Android/Sdk' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/emulator' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/platform-tools' >> ~/.bashrc
source ~/.bashrc

# Download Sauce Labs Demo App
mkdir -p mobile-tests/apps
# Download from: https://github.com/saucelabs/sample-app-mobile/releases
# Save as: mobile-tests/apps/SauceLabs.apk
```

</details>

<details>
<summary><b>🍎 macOS</b></summary>

```bash
# Install Java JDK
brew install openjdk@11

# Set JAVA_HOME
echo 'export JAVA_HOME=$(/usr/libexec/java_home)' >> ~/.zshrc
source ~/.zshrc

# Install Android Studio
brew install --cask android-studio

# After installing Android Studio, set ANDROID_HOME
echo 'export ANDROID_HOME=$HOME/Library/Android/sdk' >> ~/.zshrc
echo 'export PATH=$PATH:$ANDROID_HOME/emulator' >> ~/.zshrc
echo 'export PATH=$PATH:$ANDROID_HOME/platform-tools' >> ~/.zshrc
source ~/.zshrc

# Download Sauce Labs Demo App
mkdir -p mobile-tests/apps
# Download from: https://github.com/saucelabs/sample-app-mobile/releases
# Save as: mobile-tests/apps/SauceLabs.apk
```

</details>

<details>
<summary><b>🪟 Windows</b></summary>

1. Install Java JDK 11+ from [Oracle](https://www.oracle.com/java/technologies/downloads/)
2. Install Android Studio from [developer.android.com](https://developer.android.com/studio)
3. Set environment variables:

```powershell
# Add to System Environment Variables:
# JAVA_HOME = C:\Program Files\Java\jdk-11
# ANDROID_HOME = C:\Users\<username>\AppData\Local\Android\Sdk
# Add to PATH: %ANDROID_HOME%\emulator; %ANDROID_HOME%\platform-tools
```

4. Download Sauce Labs Demo App from [GitHub Releases](https://github.com/saucelabs/sample-app-mobile/releases)
5. Save as `mobile-tests/apps/SauceLabs.apk`

</details>

---

#### Step 7: Create and Start Android Emulator

After installing Android Studio, you need to create and start an Android emulator before running mobile tests.

<details>
<summary><b>📱 Creating an Android Emulator (All Platforms)</b></summary>

1. **Open Android Studio**
2. **Open Virtual Device Manager:**
   - Click on **More Actions** (or **Tools** menu) → **Virtual Device Manager**
   - Or click the **Device Manager** icon in the toolbar

3. **Create a New Virtual Device:**
   - Click **Create Device** (or the **+** button)
   - Select a device definition (recommended: **Pixel 6** or **Pixel 7**)
   - Click **Next**

4. **Select a System Image:**
   - Choose a system image (recommended: **API 30** or higher with **Google APIs**)
   - If the image isn't downloaded, click **Download** next to it
   - Wait for the download to complete
   - Click **Next**

5. **Configure the Emulator:**
   - Give your AVD a name (e.g., `Pixel_6_API_30`)
   - Adjust settings if needed (default is usually fine)
   - Click **Finish**

</details>

<details>
<summary><b>🚀 Starting the Android Emulator</b></summary>

**Option 1: Using Android Studio (GUI)**

1. Open Android Studio
2. Open **Virtual Device Manager** (Tools → Device Manager)
3. Click the **Play** ▶️ button next to your emulator
4. Wait for the emulator to fully boot (you'll see the Android home screen)

**Option 2: Using Command Line**

```bash
# List all available emulators
emulator -list-avds

# Start a specific emulator (replace with your AVD name)
emulator -avd Pixel_6_API_30

# Start emulator in background (Linux/macOS)
emulator -avd Pixel_6_API_30 &

# Start with specific options
emulator -avd Pixel_6_API_30 -no-snapshot-load  # Start fresh
emulator -avd Pixel_6_API_30 -no-audio          # Disable audio
```

**Windows (PowerShell)**

```powershell
# List all available emulators
emulator -list-avds

# Start a specific emulator
Start-Process emulator -ArgumentList "-avd Pixel_6_API_30"
```

</details>

<details>
<summary><b>✅ Verify Emulator is Running</b></summary>

Before running mobile tests, verify that the emulator is detected:

```bash
# Check connected devices/emulators
adb devices

# Expected output (emulator running):
# List of devices attached
# emulator-5554   device

# If you see "unauthorized" or "offline", restart the emulator
```

**Common Issues:**

| Issue | Solution |
|-------|----------|
| `emulator: command not found` | Add `$ANDROID_HOME/emulator` to PATH |
| `adb: command not found` | Add `$ANDROID_HOME/platform-tools` to PATH |
| Emulator stuck on boot | Try `emulator -avd <name> -wipe-data` |
| Device shows "offline" | Restart ADB: `adb kill-server && adb start-server` |

</details>

<details>
<summary><b>🎯 Quick Start: Running Mobile Tests</b></summary>

Once your emulator is running, follow these steps:

```bash
# Terminal 1: Start Appium Server
cd mobile-tests
npm run appium

# Terminal 2: Run the tests (wait for Appium to start)
cd mobile-tests
npm test
```

**Complete Workflow Example:**

```bash
# 1. Start emulator (in background)
emulator -avd Pixel_6_API_30 &

# 2. Wait for emulator to boot (check with adb)
adb wait-for-device

# 3. Verify device is ready
adb devices

# 4. Navigate to mobile-tests folder
cd mobile-tests

# 5. Start Appium in one terminal
npm run appium

# 6. In another terminal, run tests
npm test
```

</details>

---

## 🔌 API Tests

### About

The API tests use **Playwright** with **TypeScript** to test the [FakeStore API](https://fakestoreapi.com), a free fake REST API for testing and prototyping.

### Architecture

**Centralized Configuration:**
- **21 environment variables** (all prefixed with `API_`)
- **Zero hardcoded values** - everything in `.env`
- **Type-safe configuration** - TypeScript validation
- **config/env.config.ts** - Single source of truth
- **Automatic environment switching** - dev/hml/prod

**Configuration Files:**
```
api-tests/
├── .env                      # 21 environment variables
├── config/
│   ├── env.config.ts         # Centralized config (imports .env)
│   └── api.config.ts         # API config (imports env.config.ts)
├── playwright.config.ts      # Playwright config (imports env.config.ts)
└── tests/                    # Test files
```

### Environment Configuration

All settings are managed via environment variables:
- **Environment Selection:** `API_ENV` (dev/hml/prod)
- **Browser Selection:** `API_BROWSER` (chromium/firefox/webkit)
- **Timeouts:** `API_TIMEOUT`, `API_TEST_RETRIES`
- **Trace Mode:** `API_TRACE_MODE` (on/off/retain-on-failure/on-first-retry)
- **Screenshots:** `API_SCREENSHOT_MODE` (on/off/only-on-failure)
- **Workers:** `API_TEST_WORKERS` (parallel execution)
- **Reports:** `API_REPORT_TITLE`, `API_REPORT_FOLDER`

### Important Note: Mock API for CI/CD

> ⚠️ **Why Mock?** The FakeStore API works perfectly for local testing, but blocks requests from GitHub Actions IP ranges. To ensure tests pass in CI/CD pipelines, we implemented a **mock layer** that simulates the API responses. This allows:
> - ✅ Tests to run locally against the real API
> - ✅ Tests to run in CI with mocked responses
> - ✅ Same test logic for both environments

The mocking is controlled by environment variables:
- `CI=true` - Automatically set by GitHub Actions, enables mocking
- `API_MOCK_ENABLED=true` - Manual override to enable mocking locally

### Available Commands

```bash
cd api-tests

# Run all tests (uses real API locally, mock in CI)
npm test

# Run with mocked API
npm run test:mock

# Run with real API only
npm run test:real

# Run specific test suites
npm run test:products    # Products API tests
npm run test:users       # Users API tests
npm run test:carts       # Carts API tests

# Debug mode
npm run test:debug

# UI mode (interactive)
npm run test:ui

# Headed mode (see browser)
npm run test:headed
```

### Test Coverage

| Endpoint | Test Cases |
|----------|------------|
| `GET /products` | List all, pagination, sorting |
| `GET /products/:id` | Get single product, invalid ID |
| `GET /products/categories` | List categories |
| `GET /products/category/:name` | Filter by category |
| `POST /products` | Create product |
| `PUT /products/:id` | Update product |
| `DELETE /products/:id` | Delete product |
| `GET /users` | List all users |
| `GET /carts` | List all carts |

### View Report

```bash
cd api-tests
npx playwright show-report
```

---

## 🌐 E2E Tests

### About

The E2E tests use **Cypress** with **Cucumber (BDD)** to test [Sauce Demo](https://www.saucedemo.com), a sample e-commerce application.

### Architecture

**Centralized Configuration:**
- **29 environment variables** (all prefixed with `E2E_`)
- **Zero hardcoded values** - everything in `.env`
- **config/env.config.js** - Single source of truth
- **Automatic environment switching** - dev/hml/prod
- **Mobile viewport support** - Desktop and mobile configurations

**Configuration Files:**
```
e2e-tests/
├── .env                      # 29 environment variables
├── config/
│   └── env.config.js         # Centralized config (imports .env)
├── cypress.config.js         # Cypress config (imports env.config.js)
├── generate-report.js        # Report generator (imports env.config.js)
└── cypress/                  # Test files
```

### Environment Configuration

All settings are managed via environment variables:
- **Environment Selection:** `E2E_ENV` (dev/hml/prod)
- **Credentials:** `E2E_TEST_USERNAME`, `E2E_TEST_PASSWORD`
- **Browser Selection:** `E2E_BROWSER` (chrome/firefox/edge/electron)
- **Viewports:** `E2E_VIEWPORT_WIDTH/HEIGHT` (desktop), `E2E_VIEWPORT_MOBILE_WIDTH/HEIGHT` (mobile)
- **Timeouts:** `E2E_DEFAULT_COMMAND_TIMEOUT`, `E2E_PAGE_LOAD_TIMEOUT`, `E2E_REQUEST_TIMEOUT`
- **Retries:** `E2E_RETRIES_OPEN_MODE`, `E2E_RETRIES_RUN_MODE`
- **Reports:** `E2E_REPORT_NAME`, `E2E_REPORT_FOLDER`, `E2E_REPORT_PAGE_TITLE`
- **Features:** `E2E_VIDEO_RECORDING`, `E2E_SCREENSHOT_ON_FAILURE`

### Features Tested

- **Login Feature** - Valid/invalid login scenarios
- **Checkout Feature** - Complete purchase flow

### Available Commands

```bash
cd e2e-tests

# Open Cypress UI
npm run cypress:open

# Run all tests (headless)
npm test

# Run specific browsers
npm run test:chrome
npm run test:firefox
npm run test:edge

# Run specific features
npm run test:login
npm run test:checkout

# Run by tags
npm run test:smoke         # @Smoke tests
npm run test:regression    # @Regression tests
npm run test:positive      # @positive tests
npm run test:negative      # @negative tests

# Mobile viewport tests (375x812)
npm run test:smoke:mobile
npm run test:regression:mobile

# Generate HTML report
npm run test:report
```

### Viewport Configurations

| Mode | Width | Height | Description |
|------|-------|--------|-------------|
| Desktop | 1920 | 1080 | Full HD desktop |
| Mobile | 375 | 812 | iPhone X viewport |

### View Report

```bash
cd e2e-tests
npm run test:report
# Open: cucumber-reports/index.html
```

---

## ⚡ Performance Tests

### About

The performance tests use **K6** to load test the [JSONPlaceholder API](https://jsonplaceholder.typicode.com), a free fake API for testing.

### Prerequisites

**K6 must be installed globally** on your system. See installation instructions:
- Linux/macOS/Windows: https://k6.io/docs/getting-started/installation/

```bash
# Verify K6 installation
k6 version
```

### Test Configuration

| Parameter | Value |
|-----------|-------|
| Virtual Users (VUs) | 5 |
| Duration | 10 seconds |
| Target Endpoint | `GET /posts` |

### Thresholds

| Metric | Threshold | Description |
|--------|-----------|-------------|
| `http_req_duration` | p95 < 800ms | 95% of requests under 800ms |
| `http_req_failed` | < 1% | Less than 1% failures |
| `checks` | > 99% | Functional check pass rate |

### Available Commands

```bash
cd performance-tests

# Install dependencies (HTML reporter)
npm install

# Run load test
npm test

# Run smoke test (1 VU, 30s)
npm run test:smoke

# Run load test (10 VUs, 5m)
npm run test:load

# Run stress test (50 VUs, 10m)
npm run test:stress

# Run spike test (variable VUs)
npm run test:spike

# Generate HTML report
npm run test:report
```

### View Report

After running tests, open `performance-tests/tests/summary.html` in your browser.

---

## 📱 Mobile Tests

### About

The mobile tests use **Appium** with **WebdriverIO** to test the [Sauce Labs Demo App](https://github.com/saucelabs/sample-app-mobile), a sample mobile application for Android.

### Prerequisites

1. **Android Emulator** running or real device connected
2. **Sauce Labs APK** in `mobile-tests/apps/` folder
3. **Appium Server** running

### Available Commands

```bash
cd mobile-tests

# Start Appium Server (in a separate terminal)
npm run appium

# Run all tests
npm test

# Run specific tests
npm run test:login
npm run test:form

# Generate HTML report
npm run report

# Check Appium setup
npm run appium:doctor
```

### Test Coverage

| Feature | Test Cases |
|---------|------------|
| Login | Valid login, invalid credentials, empty fields |
| Form | Field validation, form submission |

### View Report

```bash
cd mobile-tests
npm run report
# Open: reports/html/wdio-report.html
```

---

## 📊 Reports

All test modules generate comprehensive HTML reports:

| Module | Report Location | Command |
|--------|-----------------|---------|
| API Tests | `api-tests/playwright-report/index.html` | `npx playwright show-report` |
| E2E Tests | `e2e-tests/cucumber-reports/index.html` | `npm run test:report` |
| Performance Tests | `performance-tests/tests/summary.html` | Auto-generated |
| Mobile Tests | `mobile-tests/reports/html/wdio-report.html` | `npm run report` |

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflows

The project includes powerful CI/CD pipelines with smart test execution:

| Workflow | Trigger | Description |
|----------|---------|-------------|
| `qa-ci.yml` | Push/PR to main/develop | Runs test suites (all or selective based on PR title) |
| `deploy-reports.yml` | After tests | Deploys reports to GitHub Pages |

---

### 🎯 Smart Test Execution

The CI pipeline intelligently detects which tests to run based on **Pull Request titles** or **manual selection**.

#### Automatic Execution (Pull Requests)

When you create a Pull Request, the CI automatically detects which tests to run based on **keywords in the PR title**:

| Keyword in PR Title | Tests Executed | Example PR Title |
|---------------------|----------------|------------------|
| `API` | API tests only | `[API] Add new endpoint tests` |
| `E2E` | E2E tests only | `[E2E] Fix login flow tests` |
| `Performance` or `Perf` | Performance tests only | `[Perf] Optimize load test thresholds` |
| `Mobile` | Mobile tests only | `[Mobile] Add form validation tests` |
| `All` | All test suites | `[All] Major refactor - run all tests` |
| *No keyword* | All test suites | `Update README documentation` |

**Examples:**

```bash
# PR Title: "[API] Add product filtering tests"
# Result: ✅ Runs API tests only

# PR Title: "[E2E] Update checkout flow"
# Result: ✅ Runs E2E tests only

# PR Title: "[Mobile] Fix login page tests"
# Result: ✅ Runs Mobile tests only

# PR Title: "[Performance] Increase VUs to 100"
# Result: ✅ Runs Performance tests only

# PR Title: "[API][E2E] Update authentication"
# Result: ✅ Runs both API and E2E tests

# PR Title: "Fix typo in documentation"
# Result: ✅ Runs all tests (safe default)
```

> 💡 **Pro Tip:** Use multiple keywords to run multiple test suites! Example: `[API][E2E] Update auth flow` will run both API and E2E tests.

---

### 🚀 Manual Workflow Execution

You can also run tests manually from GitHub Actions with full control:

#### Steps to Run Manually:

1. **Go to Actions Tab**
   - Navigate to your GitHub repository
   - Click on the **Actions** tab

2. **Select Workflow**
   - Click on **QA CI Pipeline** workflow

3. **Run Workflow**
   - Click the **Run workflow** button (top right)
   - You'll see a dropdown menu with options:

4. **Configure Execution**
   - **Use workflow from:** Select the branch (main, develop, feature/your-branch)
   - **Select which test suite(s) to run:** Choose from:
     - `api` - API tests only
     - `e2e` - E2E tests only
     - `performance` - Performance tests only
     - `mobile` - Mobile tests only
     - `all` - All test suites

5. **Run**
   - Click the green **Run workflow** button

#### Manual Execution Examples:

```yaml
# Scenario 1: Test API changes on a feature branch
Branch: feature/new-api-endpoint
Test Suite: api
Result: Runs API tests from your feature branch

# Scenario 2: Run full regression on develop
Branch: develop
Test Suite: all
Result: Runs all test suites from develop branch

# Scenario 3: Test mobile changes before merging
Branch: feature/mobile-improvements
Test Suite: mobile
Result: Runs mobile tests from your feature branch

# Scenario 4: Quick E2E smoke test on main
Branch: main
Test Suite: e2e
Result: Runs E2E tests from main branch
```

---

### 📊 Viewing Test Reports

After tests complete, you can view detailed reports:

#### Option 1: GitHub Actions Artifacts

1. Go to **Actions** tab in your GitHub repository
2. Click on the workflow run
3. Scroll down to **Artifacts** section
4. Download the reports you need:
   - `api-playwright-report` - Playwright HTML report
   - `e2e-cucumber-report` - Cucumber HTML report with feature breakdown
   - `e2e-screenshots` - Cypress screenshots (on failure)
   - `e2e-videos` - Cypress videos
   - `performance-html-report` - K6 HTML report
   - `mobile-test-report` - Mobile test HTML report

#### Option 2: GitHub Pages (if configured)

- Reports are automatically deployed to GitHub Pages after successful runs
- Access at: `https://rodrigosalles7.github.io/qa-automation-framework/`

#### Option 3: CI Summary

- Click on any workflow run
- View the **Summary** tab for a quick overview:
  ```
  🎯 QA Pipeline Execution Summary
  
  Test Results:
  | Test Suite         | Status    |
  |--------------------|-----------|
  | API Tests          | ✅ success |
  | E2E Tests          | ✅ success |
  | Performance Tests  | ✅ success |
  | Mobile Tests       | ⏭️ skipped |
  
  Execution Details:
  - Trigger: pull_request
  - Branch: feature/api-improvements
  - Actor: yourusername
  ```

---

### 🔧 CI/CD Configuration

The pipeline is configured with:

| Feature | Description |
|---------|-------------|
| **Node.js Version** | v20.x LTS |
| **Parallel Execution** | Tests run in parallel for faster results |
| **Continue on Error** | All tests run even if one fails |
| **Artifact Retention** | Reports kept for 30 days |
| **Timeout Protection** | E2E: 30 min, Mobile: 60 min |
| **Smart Caching** | npm dependencies cached for faster builds |

---

### 💡 Best Practices for CI/CD

1. **Use descriptive PR titles** with appropriate keywords
2. **Run locally first** before pushing to CI
3. **Check artifacts** for detailed test reports
4. **Use manual execution** to test feature branches before PR
5. **Monitor CI time** and optimize long-running tests
6. **Review failed tests** in artifacts before re-running

---

## �️ Troubleshooting

<details>
<summary><b>Playwright browsers not found</b></summary>

```bash
cd api-tests
npx playwright install
```

</details>

<details>
<summary><b>Cypress not opening</b></summary>

```bash
cd e2e-tests
npx cypress verify
npx cypress cache clear
npm install cypress --save-dev
```

</details>

<details>
<summary><b>K6 command not found</b></summary>

Reinstall K6 following the instructions for your OS in [Step 4](#step-4-install-k6-performance-tests).

</details>

<details>
<summary><b>Appium not connecting to device</b></summary>

```bash
# Check connected devices
adb devices

# Restart ADB
adb kill-server
adb start-server

# Verify Appium
cd mobile-tests
npm run appium:doctor
```

</details>

<details>
<summary><b>Mobile app not found</b></summary>

1. Download the APK from [Sauce Labs Releases](https://github.com/saucelabs/sample-app-mobile/releases)
2. Save it as `mobile-tests/apps/SauceLabs.apk`
3. Update the path in `mobile-tests/wdio.conf.js` if needed

</details>

---

## 📜 Installation Scripts

### Linux/macOS Setup Script (setup.sh)

Create a file called `setup.sh` in the root directory:

```bash
#!/bin/bash

echo "🚀 QA Automation Framework - Setup Script"
echo "=========================================="

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "\n${YELLOW}Checking Node.js...${NC}"
if command -v node &> /dev/null; then
    echo -e "${GREEN}✓ Node.js $(node --version) installed${NC}"
else
    echo "Node.js not found. Please install Node.js v20.x first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Install dependencies
echo -e "\n${YELLOW}Installing dependencies...${NC}"
npm run install:all

# Install Playwright browsers
echo -e "\n${YELLOW}Installing Playwright browsers...${NC}"
cd api-tests && npx playwright install && cd ..

# Check K6
echo -e "\n${YELLOW}Checking K6...${NC}"
if command -v k6 &> /dev/null; then
    echo -e "${GREEN}✓ K6 $(k6 version) installed${NC}"
else
    echo -e "${YELLOW}K6 not found. Install it manually for performance tests.${NC}"
fi

echo -e "\n${GREEN}=========================================="
echo "✓ Setup complete!"
echo "=========================================="
echo -e "${NC}"
echo "Quick start commands:"
echo "  npm run test:api         - Run API tests"
echo "  npm run test:e2e         - Run E2E tests"
echo "  npm run test:performance - Run Performance tests"
echo "  npm run test:mobile      - Run Mobile tests (requires emulator)"
```

### Windows Setup Script (setup.ps1)

Create a file called `setup.ps1` in the root directory:

```powershell
Write-Host "🚀 QA Automation Framework - Setup Script" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# Check Node.js
Write-Host "`nChecking Node.js..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "✓ Node.js $(node --version) installed" -ForegroundColor Green
} else {
    Write-Host "Node.js not found. Please install Node.js v20.x first." -ForegroundColor Red
    Write-Host "Visit: https://nodejs.org/"
    exit 1
}

# Install dependencies
Write-Host "`nInstalling dependencies..." -ForegroundColor Yellow
npm run install:all

# Install Playwright browsers
Write-Host "`nInstalling Playwright browsers..." -ForegroundColor Yellow
Set-Location api-tests
npx playwright install
Set-Location ..

# Check K6
Write-Host "`nChecking K6..." -ForegroundColor Yellow
if (Get-Command k6 -ErrorAction SilentlyContinue) {
    Write-Host "✓ K6 installed" -ForegroundColor Green
} else {
    Write-Host "K6 not found. Install it manually for performance tests." -ForegroundColor Yellow
}

Write-Host "`n==========================================" -ForegroundColor Green
Write-Host "✓ Setup complete!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host "`nQuick start commands:"
Write-Host "  npm run test:api         - Run API tests"
Write-Host "  npm run test:e2e         - Run E2E tests"
Write-Host "  npm run test:performance - Run Performance tests"
Write-Host "  npm run test:mobile      - Run Mobile tests (requires emulator)"
```

---

## 📝 Best Practices Implemented

- ✅ **Centralized Configuration** - Single source of truth via env.config files
- ✅ **Environment Variables** - 50+ variables (21 API, 29 E2E) with prefixes
- ✅ **Zero Hardcoded Values** - All settings externalized to .env files
- ✅ **Type-Safe Configuration** - TypeScript validation for API tests
- ✅ **Page Object Model (POM)** - For E2E and Mobile tests
- ✅ **Separation of Concerns** - Config, tests, and utilities separated
- ✅ **Positive and Negative Testing** - Comprehensive test coverage
- ✅ **Error Handling** - Proper error management in all tests
- ✅ **Detailed Reports** - HTML reports for all test types
- ✅ **CI/CD Integration** - GitHub Actions workflows with environment variables
- ✅ **Mock API Layer** - Enables testing in restricted environments
- ✅ **Cross-Browser Support** - Chrome, Firefox, Edge, Webkit testing
- ✅ **Responsive Testing** - Desktop and mobile viewports
- ✅ **Multi-Environment Support** - Easy switching between dev/hml/prod

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👤 Author

Developed as part of a QA Senior technical assessment, demonstrating industry best practices and production-ready test automation architecture.

---

<div align="center">

**Made with ❤️ for Quality Assurance**

</div>