# OurMall.eu - Multi-Vendor E-Commerce App

A React Native mobile application built for the OurMall.eu mobile developer assessment. Demonstrates multi-vendor e-commerce logic including dynamic pricing, cart management, order creation with vendor splitting, and item-level cancellation.

## Tech Stack

- **React Native** with **Expo SDK 52+**
- **TypeScript** (strict mode)
- **Zustand** for state management (with AsyncStorage persistence)
- **React Navigation** (tabs + stack with custom headers)
- **Geologica** font (from brand guidelines)
- **react-native-svg** for brand logo rendering

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npx expo start

# Run on iOS Simulator
npx expo start --ios

# Run on Android Emulator
npx expo start --android
```

## Project Structure

```
src/
├── theme/          Brand colors, fonts, fontSizes, spacing, common styles
├── types/          All TypeScript interfaces in one file
├── mock/
│   ├── db.json     Seed database (vendors, categories, products)
│   ├── api/        Simulated API layer (all functions in one file)
│   └── store.ts    Loads db.json, persists cart & orders to AsyncStorage
├── stores/         Zustand stores (cart, orders, filters)
├── hooks/          Custom hooks (product list, cart, checkout, etc.)
├── utils/          Pricing, validation, formatters, debounce
├── components/     Reusable UI components (grouped by feature)
├── screens/        App screens (UI only, logic in hooks)
└── navigation/     Tab + stack navigation
```

## Features Implemented

### Task 1: Product Listing + Dynamic Pricing
- Product list with image, name, price, vendor, discount badge, stock status
- Live countdown timer for offer expiry with auto price update
- Search with debounced input (600ms)
- Filters: category, price range, in-stock toggle
- Pagination via infinite scroll (FlatList `onEndReached`)
- Error states with retry, empty states, skeleton loaders

### Task 2: Cart + Multi-Vendor Logic
- Add to cart with duplicate merging (same product increments qty)
- Items grouped by vendor with pricing breakdown
- Product-level discounts preserved from offer at time of add
- Cart-level discounts (€100+ = 5% off, €200+ = 10% off)
- Periodic price reconciliation (every 15s) detects expired offers & stock changes
- Cart and stock changes persisted to AsyncStorage

### Task 3: Checkout + Order + Cancellation
- Pre-checkout validation (stock, price, offer status)
- Order creation splits items into SubOrders per vendor
- Cart-level discount distributed proportionally across SubOrders
- Stock decremented on order creation, restored on cancellation
- Cancel individual items or entire order
- Refund calculation with total recalculation
- Item status flow: Pending → Confirmed → Shipped → Delivered / Cancelled
- Animated order confirmation screen

## System Design

See [docs/system-design.md](docs/system-design.md) for the architecture document covering:
- Multi-vendor order structure
- Order splitting strategy
- Cancellation & refund logic
- Simulated API structure

## Data Layer

- **`db.json`** — seed database with vendors, categories, and products (read-only at runtime)
- **`store.ts`** — loads seed data into memory, persists cart, orders, and stock to AsyncStorage
- **API layer** — simulated functions with configurable latency (200-800ms) and random failure injection (~5% error rate)
- On app restart: products reset with fresh discount timers, cart and orders are restored from storage

## Key Design Decisions

1. **Zustand over Redux**: Simpler API, less boilerplate, sufficient for this scope
2. **Custom hooks for screens**: All business logic extracted into hooks, screens are UI only
3. **JSON seed database**: Product catalog lives in `db.json`, runtime state in AsyncStorage
4. **Debounced search**: 600ms delay prevents excessive API calls while typing
5. **Custom headers with SafeAreaView**: Consistent header behavior across all devices
6. **Proportional cart discount distribution**: Fair split across vendor SubOrders
