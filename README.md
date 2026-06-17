# Playwright project (AIagentmcp)

This folder contains a minimal Playwright Test scaffold.

Quick start:

1. Open a terminal in this folder:

```powershell
cd "c:\Users\ad\Desktop\python sdet\AIagentmcp"
```

2. Initialize and install dev dependencies:

```powershell
npm init -y; npm i -D @playwright/test; npx playwright install
```

3. Run tests:

```powershell
npm test
```

Files:
- `package.json` — scripts & dependency entry
- `playwright.config.js` — basic configuration
- `tests/example.spec.js` — sample JS sample test
- `requirements.txt` — Python dependencies
- `pytest.ini` — pytest config for Python tests
- `tests/test_orangehrm.py` — Python OrangeHRM login test

Ask me to run the install and run the sample test for you.

## Python Playwright setup

If you prefer Python, install dependencies and browsers:

```powershell
cd "c:\Users\ad\Desktop\python sdet\AIagentmcp"
pip install -r requirements.txt
python -m playwright install
pytest tests/test_orangehrm.py
```

The Python test is in `tests/test_orangehrm.py` and logs in to OrangeHRM before clicking `Admin`.
