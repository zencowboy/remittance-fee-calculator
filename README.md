Remittance Fee Calculator
=========================

This is a simple web app to explore the economics of a remittance transfer.

It takes the following **inputs**:

- **Transfer amount**: Amount sent by the sender (in sender currency).
- **FX spread %**: Percentage FX spread applied on the transfer amount.
- **Network fee**: Network or rail fee paid by the sender (e.g. blockchain / payment rail).
- **Payout fee**: Fee charged on the payout side (treated as part of the platform margin).

It calculates these **outputs**:

- **Total cost to sender**  
  `totalCost = transferAmount + networkFee`

- **Final payout to recipient**  
  `finalPayout = max(transferAmount - fxSpreadValue - payoutFee, 0)`  
  where `fxSpreadValue = transferAmount * fxSpreadPercent / 100`

- **Platform margin**  
  `platformMargin = fxSpreadValue + payoutFee`

So:

- FX spread and payout fee are treated as **platform economics**.
- Network fee is treated as a **pass‑through cost** that the sender pays but does not count as margin.

Getting started
---------------

1. Open the `AI LAB` folder.
2. Open `index.html` in your browser (double‑click or drag into a browser window).
3. Enter values and click **Calculate**.

How to move this app to GitHub
------------------------------

Because your desktop directory is already a Git repository that includes other personal files, the safest approach is to create a dedicated GitHub repository and only add the calculator files to it.

### 1. Create a new repository on GitHub

1. Go to `https://github.com` and sign in.
2. Click **New** (New repository).
3. Name it something like `remittance-fee-calculator`.
4. Leave it **Public** or **Private** as you prefer.
5. Do **not** add any files (no README, no .gitignore, no license) – or if you do, be sure to pull them first.
6. Click **Create repository**.

### 2. Create a clean project folder for this app

From a terminal:

```bash
cd "/Users/mitchelldeyoung/Desktop/Desktop - Mitch's MacBook Pro/AI LAB"
mkdir remittance-fee-calculator
cp index.html styles.css script.js README.md remittance-fee-calculator/
cd remittance-fee-calculator
```

### 3. Initialize Git in that folder and make the first commit

```bash
git init
git add .
git commit -m "Initial commit: remittance fee calculator"
```

### 4. Connect to GitHub and push

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username, and if the remote URL GitHub shows you is slightly different, use that instead.

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/remittance-fee-calculator.git
git branch -M main
git push -u origin main
```

After this, your **Remittance Fee Calculator** app will be in its own clean repository on GitHub, separate from the rest of your desktop Git repository.

