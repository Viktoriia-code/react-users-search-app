# Users App

A minimal React + TypeScript directory app that fetches and displays users from a REST API, with live search filtering.

## Tech Stack

- **React 18** with TypeScript
- **Vite** — dev server and bundler
- **Tailwind CSS v4** — utility-first styling

## Project Structure

```
src/
├── components/
│   ├── Header.tsx        # Page title and decorative rule
│   ├── SearchBar.tsx     # Controlled search input with result count
│   ├── UserList.tsx      # List container with empty state and footer
│   └── UserListItem.tsx  # Single user row with avatar, name, email
├── types.ts              # User type definition
├── App.tsx               # Data fetching, search state, layout
└── main.tsx              # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install dependencies

```bash
npm install
```

### Run dev server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Data Source

Users are fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) — a free fake REST API for testing.

## Features

- Fetches 10 mock users on mount
- Live search filtering by name (case-insensitive)
- Result count shown in search field while typing
- Empty state message when no results match
- Total record count in footer