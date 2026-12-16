# Abanyamuryango — Members Directory

A paginated members directory for a fictional Kigali cooperative, built with React, Vite, TanStack Query, and the DummyJSON Users API.

## Features

- Server-side pagination with page sizes of 10, 20, and 50
- Server-side sorting by name and age
- Debounced member search
- Gender filter
- URL-synced table state with browser Back and Forward support
- Loading skeleton, updating indicator, empty state, and error retry
- Horizontally scrollable table with a sticky Name column on narrow screens

## Responsive table choice

On narrow screens, the table scrolls horizontally while the Name column stays visible on the left. This helps readers identify each member while viewing other columns.

## Screenshots

### Desktop

![Desktop members table](src/screenshots/desktop.png)

### Mobile

![Narrow mobile members table](src/screenshots/narrow%20mobile%20table.png)

### Empty search results

![Empty search results](src/screenshots/empty%20results.png)

### Error state

![Members loading error with retry button](src/screenshots/error%20state.png)

## Run locally

```bash
npm install
npm run dev

Data source
DummyJSON Users API