# Shoe Costing Calculator

A small web tool for shoe makers that works out cost per pair and real profit for a production batch, selling direct or through a marketplace.

[Live demo](https://shoe-costing-calculator.vercel.app/)

## Why I built it

This tool is based on a real workflow: producing shoes in batches bought per kodi (1 kodi = 20 pairs), ordering custom boxes and plastic for the whole batch, then selling either directly or through a marketplace that takes a fee.

## How it is calculated

- Total cost = production price × quantity + box cost + plastic cost.
- Cost per pair = total cost ÷ number of pairs.
- Direct profit per pair = selling price − cost per pair.
- Marketplace profit per pair = selling price − cost per pair − marketplace fee (a percentage of selling price) − shipping paid by the seller.
- Margins are shown both on cost and on selling price.

Example: 5 kodi (100 pairs) at Rp 2.000.000 per kodi, boxes at Rp 2.000.000, plastic at Rp 1.000.000, and a selling price of Rp 200.000 per pair gives a cost per pair of Rp 130.000. Direct profit is Rp 70.000 per pair (53.8% on cost, 35.0% on price). Marketplace profit is Rp 42.000 per pair with a 10% fee and Rp 8.000 shipping (32.3% on cost, 21.0% on price).

## Built with

Next.js, TypeScript, and Tailwind CSS. There is no backend or database; all calculations run in the browser.

## Run locally

```bash
npm install
npm run dev
```

## Author

[Wian Astrillia](https://belleian.vercel.app)
