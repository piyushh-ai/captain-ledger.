# Captain Ledger

A mobile-first personal ledger for Rapido and Uber captains. Track daily earnings, cash/online collections, expenses, borrowed money and partial repayments.

## Features

- Dashboard: today's earnings, online/cash split, expenses, net profit and outstanding loans.
- Add Entry: earnings (Rapido, Uber, Other), expenses (Petrol, Phone Holder, Other) and borrowed money.
- History: day-wise summaries, date range filter, edit and delete entries.
- Borrow: lender-wise loan balances and partial repayments.
- LocalStorage persistence; no login, server, database or paid UI libraries.
- Responsive dark-first interface and bottom navigation.

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Starting data

On first launch, the app seeds:
- ₹750 borrowed from Mom for petrol.
- ₹450 borrowed from Mom for a phone holder.
- ₹168 Rapido earning dated yesterday.

The seed is written to localStorage on first launch. Clearing browser site data resets the app and seeds the starting data again.

## Data and privacy

All ledger information is stored in the current browser's localStorage. It does not sync between devices or browsers. Clearing site data can erase it. This version has no authentication, backend, encryption, or cloud backup. Avoid using it as the only record of important financial information.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the `captain-ledger` GitHub repository.
4. Keep the detected framework as **Next.js**. No environment variables are required.
5. Click **Deploy**.
6. Vercel will provide a live URL. Every browser/device has its own localStorage, so data is not shared across devices.

You can also deploy with the Vercel CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

## MongoDB-ready structure

The UI reads and writes through `components/LedgerProvider.js`; persistence is isolated in `lib/storage.js`. To add MongoDB later:

1. Create a server-side data layer (for example, `lib/repositories/ledgerRepository.js`).
2. Add Next.js Route Handlers under `app/api/entries` and `app/api/repayments`.
3. Replace the localStorage adapter with API calls from the provider.
4. Add authentication and per-user authorization before storing real financial records.
5. Store MongoDB credentials only in Vercel environment variables, never in client-side code.

## Notes

- Currency is INR.
- The date used for the initial ₹168 earning is calculated as yesterday on the first run.
- “Repay” is recorded against a selected loan from the Borrow page, ensuring the correct outstanding balance is updated.
