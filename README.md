
## Requirements

- Node.js v18+
- Linux (Ubuntu / Alpine supported)
- npm

---

## Setup Instructions

### 1. Install dependencies

npm install

---

### 2. Install Playwright browsers

npx playwright install --with-deps

---

### 3. Configure the test

Edit:

config/config.yaml

Set:

- loginUrl
- username
- password
- expectedPortfolioValue

---

### 4. Run the test

npm test

---

## Env set up 

All environment-specific configuration is handled in:

config/config.yaml

---

