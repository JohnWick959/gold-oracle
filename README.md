# 🥇 Gold Oracle — XAU/USD Dashboard

Polymarket prediction data dashboard + TradingView real-time chart for gold trading.

## Features

- 📈 **TradingView Chart** — Real-time XAU/USD with RSI, EMA9, EMA21 indicators
- 🎯 **Price Target Ladder** — Polymarket probabilities for gold price levels
- 🔮 **Gold Futures (GC)** — Price targets by end of June 2026
- 🧠 **Suggested Portfolio** — Budget allocation strategy
- 🌙 **Dark Mode** — Professional trading aesthetic
- ⚡ **Live Indicators** — RSI(14), EMA(9), EMA(21) pre-loaded

## Quick Start

### Local
เปิด `index.html` ใน browser โดยตรง (Chrome, Edge, Firefox)

### Deploy to Production (ฟรี)

#### Option 1: GitHub Pages (recommended)
```bash
# 1. Create a new GitHub repository
# 2. Upload files
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USER/gold-oracle.git
git push -u origin main

# 3. Go to Settings → Pages → Deploy from main branch
#    Your site will be live at: https://YOUR_USER.github.io/gold-oracle/
```

#### Option 2: Vercel (1-click)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd gold-oracle
vercel --prod
```

#### Option 3: Netlify
1. Drag `gold-oracle` folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your site is live instantly

#### Option 4: Cloudflare Pages
1. Go to Cloudflare Dashboard → Pages
2. Upload the `gold-oracle` folder

## Configuration

Edit `assets/config.js`:

```javascript
const CONFIG = {
  gold: { currentPrice: 4550 },
  data: { liveMode: false, refreshInterval: 300 },
  portfolio: { budget: 10 },
  // See config.js for all options
};
```

## File Structure

```
gold-oracle/
├── index.html         # Main dashboard
├── assets/
│   └── config.js      # Configuration
├── data/              # (future) Cached data
└── README.md
```

## Tech Stack

- Tailwind CSS (CDN)
- TradingView Chart Widget (free)
- Polymarket API
- Zero build step — pure HTML/JS

## Disclaimer

Not financial advice. Data is for informational purposes only.
