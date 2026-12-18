# IDS Dashboard

A dashboard for exploring the NSL-KDD intrusion detection dataset, built with React, Vite and Tailwind CSS.

## Features

- Admin and user login with roles (demo accounts, stored in the browser)
- Dataset dashboard: normal vs anomaly split, protocols and top services
- Records table with search, filters and pagination
- Protocol statistics, summary report and CSV export
- User management (add, edit, delete) and profile page
- Settings saved in the browser

## Getting started

1. Install the packages:
   ```
   npm install
   ```
2. The dataset is already included at `public/train.csv` (NSL-KDD, about 151,000 records).
   To use another file, it needs these columns: `protocol_type`, `service`, `flag`, `src_bytes`, `dst_bytes`, `duration`, `class`.
3. Start the app:
   ```
   npm run dev
   ```

## Demo accounts

| Role  | Username | Password |
|-------|----------|----------|
| Admin | admin    | admin123 |
| User  | ahmed    | user123  |

All data is kept in the browser (localStorage). This is a demo project, not a production security system.
