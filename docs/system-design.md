# OurMall.eu - System Design

## 1. Multi-Vendor Order Structure

The idea here is simple — the user has one cart, but items can come from different vendors. So when they place an order, we split it behind the scenes into sub-orders, one for each vendor. Each sub-order is independently fulfillable, meaning Vendor A can ship their items without waiting on Vendor B.

```
Order (ORD-0001)
├── SubOrder (ORD-0001-V-v1)  → TechZone
│   ├── Wireless Headphones x1
│   └── Smart Watch x1
└── SubOrder (ORD-0001-V-v2)  → FashionHub
    └── Denim Jacket x2
```

So the hierarchy is: **Order → SubOrders → Items**. The top-level order tracks the grand total, overall status, and any refunds. Each sub-order has its own vendor, items, and subtotal.

## 2. How Order Splitting Works

When the user hits checkout, here's what happens step by step:

1. We first **validate** everything — is the stock still available? Did any prices change? Did any offers expire?
2. Then we **group** the cart items by their `vendorId`
3. Each group becomes a **SubOrder** with its own ID format: `{orderId}-V-{vendorId}`
4. If there's a cart-level discount (like 10% off for spending over 200), we **distribute it proportionally** across sub-orders based on their weight in the total
5. We **decrement stock** for each item
6. Finally, we **clear the cart**

There are two cart discount tiers:
- Spend over €100 after product discounts → **5% off**
- Spend over €200 after product discounts → **10% off**

The cart discount is distributed proportionally across sub-orders and down to each item. So if SubOrder A is worth €150 (60%) and SubOrder B is worth €100 (40%) of a €250 total, and the cart discount is €25 — A gets €15 off and B gets €10 off. Each item within a sub-order also gets its proportional share tracked as `paidAmount`, which is what we use for refunds.

## 3. Item-Level Cancellation & Refund

Cancellation can happen at two levels — cancel a single item, or cancel the entire order.

The rule is straightforward: you can only cancel items that are still `pending` or `confirmed`. Once something is `shipped` or `delivered`, it's too late.

When an item gets cancelled:
- The refund is the **actual amount paid** (`paidAmount`) for that item — this accounts for both product discounts and the item's proportional share of any cart-level discount
- Stock gets **restored** back to the product
- Sub-order and order totals are **recalculated** without the cancelled items

**Refund example:**
- Smart Watch: base price €199.99, product discount -€30 → unit price €169.99
- Headphones: base price €89.99, no discount → unit price €89.99
- Cart total after product discounts: €259.98 → 10% cart discount = -€26.00
- Smart Watch's share of cart discount: €26 × (169.99 / 259.98) ≈ €17.00
- Smart Watch `paidAmount`: €169.99 - €17.00 = **€152.99**
- If cancelled, refund = **€152.99** (not €199.99 or €169.99)

The order status updates automatically based on what's left:
- Everything still active → `active`
- Some items cancelled → `partially_cancelled`
- All items cancelled → `fully_cancelled`

Here's the status flow for each item:

```
pending ──→ confirmed ──→ shipped ──→ delivered
   │            │
   └────────────┴──→ cancelled
```

## 4. Data Layer

The product catalog is stored in a `db.json` file that acts as the seed database. On launch, the app loads this into memory and applies fresh discount expiry timestamps. Cart, orders, and stock changes are persisted to AsyncStorage so they survive between sessions. On restart, products get new offer timers but cart and orders are restored.

This setup means swapping in a real backend would just mean replacing the API function implementations — the UI and stores wouldn't need to change.

## 5. Simulated API Layer

Since there's no real backend, I built a mock API layer under `src/mock/api/` that simulates how the app would talk to a server. Every function has realistic async delays and a small random error rate to mimic network failures — so the app handles loading states, errors, and retries the same way it would with a real API.

Here's what the layer covers:

### Cart Functions
- **addToCart(productId, quantity)** — adds an item or merges quantity if it already exists, capped at available stock
- **updateCartItemQuantity(productId, quantity)** — updates quantity, validates against current stock
- **removeFromCart(productId)** — removes an item from the cart
- **refreshCart()** — re-validates every item against the current product data and returns warnings if anything changed (price went up, offer expired, stock dropped)
- **clearCart()** — empties the cart after order placement

### Order Functions
- **createOrder()** — validates the cart, groups items by vendor into sub-orders, distributes cart discounts proportionally, decrements stock, and creates the order
- **fetchOrders()** — returns all orders (newest first)
- **fetchOrderById(id)** — returns a single order with all its sub-orders and items
- **cancelOrderItem(orderId, subOrderId, itemId)** — cancels one item, restores stock, recalculates totals
- **cancelFullOrder(orderId)** — cancels all cancellable items in the order

### Product Functions
- **fetchProducts(filters, page, pageSize)** — paginated product list with search, category, price range, and stock filters
- **fetchProductById(id)** — single product lookup

The function signatures and return types are designed so swapping in a real backend would just mean replacing the implementations without touching any UI or store code.

## 6. Edge Cases

| What could happen | How we handle it |
|---|---|
| Offer expires while item is in cart | Cart refresh detects it, updates the price, warns the user |
| Stock runs out after adding to cart | Pre-checkout validation catches it and blocks the order |
| Stock drops below cart quantity | Auto-adjusts quantity down to what's available |
| Same product added twice | Merges into one entry, adds quantities (capped at stock) |
| API fails during checkout | Shows error with retry, no partial order gets created |
| User tries to cancel a shipped item | Blocked — only pending/confirmed items are cancellable |
| Every item in an order gets cancelled | Order status becomes `fully_cancelled`, full refund calculated |
| Price changes between cart and checkout | Detected during validation and shown as a warning |
