# The Daily Harvest

A modern e-commerce web app built with React, TypeScript, and Vite. Features include product browsing, cart management, checkout flow, and user reviews.

---

## 🌟 Features

- Product listing and details
- Shopping cart with add/remove functionality
- Checkout modal
- User review submission
- Admin metrics (planned)
- Responsive design

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js v18+
- npm (or yarn)

### Setup
```bash
cd eCommApp
npm install
```

### Start Development Server
```bash
npm run dev
```
Visit: http://localhost:3000

### Run Tests
```bash
npm run test         # Run all tests
npm run test:coverage # See test coverage
npm run test:ui      # Interactive test UI
```

### Lint Code
```bash
npm run lint
```

### Build for Production
```bash
npm run build
npm run preview      # Preview production build
```

---

## 📁 Project Structure

```
eCommApp/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable React components
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── context/         # Cart state logic
│   ├── test/            # Test setup and custom render utilities
│   ├── App.tsx          # Main App component
│   ├── App.css          # App styles
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── README.md            # This file
```

---

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run all tests
- `npm run test:coverage` - See test coverage
- `npm run test:ui` - Interactive test UI

---

## 🔑 Important Files

- `src/components/` — All React components (only CartPage has tests)
- `src/context/CartContext.tsx` — Cart state logic
- `src/utils/helpers.ts` — Utility functions
- `src/test/` — Test setup and custom render utilities
- `App.tsx` — Main app component
- `main.tsx` — App entry point

---

## 🧪 Testing & Coverage

- Tests use Vitest and Testing Library.
- Add new tests as `.test.tsx` files next to components or in `src/test/` for shared logic.
- Run `npm run test:coverage` to see coverage and identify gaps.

---

## 💡 Contributing

- Please add tests for new features.
- Keep code style consistent (run `npm run lint`).
- Document new components and utilities.
