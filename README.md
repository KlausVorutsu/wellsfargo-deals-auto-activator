# Wells Fargo Auto-Activate Deals

![Wells Fargo Auto-Activate Deals Screenshot](assets/screencapture-web-secure-wellsfargo-auth-deals-portal.png)

A Tampermonkey userscript that automatically activates all available cash-back deals on the Wells Fargo Deals Portal. 

Instead of manually clicking "Activate" on dozens of individual offers and waiting for the slow pop-up dialogs to close, this script adds a simple floating button to the page that does it all for you automatically.

> **⚠️ Important Note:** To keep your browser running smoothly and securely, this script is designed to be **only active when you land directly on the My Wells Fargo Deals page** (`auth/deals-portal`). It will remain completely inactive and invisible on your main account summary or any other banking pages.

## Features
* **One-Click Activation:** Adds a floating red "Auto-Activate Deals" button to the bottom right of the page.
* **Smart Polling:** Accounts for Wells Fargo's dynamic page reloading by re-fetching available deals in real-time.
* **Safe Delays:** Includes built-in delays (1–2 seconds) to avoid spamming Wells Fargo's servers or triggering bot detection.
* **Targeted Execution:** Strict URL matching ensures the script only runs exactly where it is needed.

## Installation

1. Install a userscript manager browser extension like [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Safari, Firefox).
2. **[Click here to install the script](https://github.com/KlausVorutsu/wellsfargo-deals-auto-activator/raw/refs/heads/main/wellsfargo-deals.user.js)**.
3. Tampermonkey will open a new tab. Click **Install**.

## Usage

1. Log in to your Wells Fargo account.
2. Navigate to the **My Wells Fargo Deals** page.
3. Wait a few seconds for the page to fully load. A red **Auto-Activate Deals** button will appear in the bottom right corner of your screen.
4. Click the button, sit back, and let it run! 
5. An alert will notify you when all available deals have been successfully activated.

## Disclaimer

This is a third-party script and is not affiliated with, endorsed by, or created by Wells Fargo. It simply automates clicks on your behalf. Use at your own risk. The script does not collect, store, or transmit any personal or financial data.
