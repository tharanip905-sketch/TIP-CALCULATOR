# TipSplit ₹ — Tip & Bill Splitter

A modern, responsive Tip Calculator web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React Icons** featuring a dark SaaS-inspired UI (`#0B0B0F` background, `#17171F` cards, `#A855F7` neon purple accents) and **Indian Rupee (`₹`)** currency formatting.

## Features

- **Bill Amount in INR (`₹`)**: Real-time currency input with Indian digit grouping (`Intl.NumberFormat('en-IN')`) and quick clear button.
- **Tip Percentage Presets & Custom Input**: Quick presets for `5%`, `10%`, `15%`, `20%`, and `25%` plus a custom tip percentage field with active selection highlighting.
- **People Stepper**: Touch-friendly `+` and `-` buttons alongside direct numeric entry (defaults to `1`, minimum `1`).
- **Live Split Breakdown**:
  - Total Per Person
  - Tip Per Person
  - Total Tip Amount
  - Total Bill (including tip)
- **Validation & Friendly Errors**: Prevents negative values, invalid text, and out-of-range inputs without breaking calculations.
- **Copy Results & Reset**: One-click formatted receipt summary copy (`Copy Results`) and instant `Reset` back to defaults.
- **Responsive & Accessible**: Two-column desktop layout, single-column mobile layout, keyboard focus indicators, and ARIA labels/live regions.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Project Structure

```text
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components
    │   ├── BillInput.jsx
    │   ├── Header.jsx
    │   ├── PeopleCounter.jsx
    │   ├── ResultRow.jsx
    │   ├── ResultsPanel.jsx
    │   └── TipSelector.jsx
    └── utils
        ├── calculator.js
        └── calculator.test.js
```

## Local Installation & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

3. **Run unit tests**:
   ```bash
   npm test
   ```

4. **Create a production build**:
   ```bash
   npm run build
   ```

5. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

## Deploying to Vercel

This repository includes [`vercel.json`](./vercel.json) pre-configured for Vite.

### Option 1: Deploy with Vercel CLI

1. Install the Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. Deploy from the project root:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard (Git)

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Vite via `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
5. ## 🌐 Live Demo

🚀 **Try Tiply Live:**
https://tiply-eight.vercel.app

## 🔗 Project Links

- Live Website: https://tiply-eight.vercel.app
- GitHub Repository: https://github.com/tharanip905-sketch/TIP-CALCULATOR
