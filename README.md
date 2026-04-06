# FinanceOS — Finance Dashboard UI

A clean, interactive finance dashboard built with **React + Vite**, featuring role-based UI, dark/light theme, dynamic charts, and full transaction management.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂 Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── SummaryCards.jsx   # Balance, Income, Expense cards with count-up animation
│   │   ├── Charts.jsx         # Area chart (balance trend) + Donut chart (spending)
│   │   ├── Insights.jsx       # Savings rate, top categories, monthly comparison
│   │   └── RecentActivity.jsx # Latest 6 transactions feed
│   ├── Layout/
│   │   ├── Sidebar.jsx        # Navigation, role toggle, theme toggle
│   │   └── Topbar.jsx         # Page header with hamburger menu on mobile
│   └── Transactions/
│       └── TransactionList.jsx # Full table with search, filter, sort, add/delete
├── context/
│   └── AppContext.jsx          # Global state: transactions, role, theme, summary
├── data/
│   └── mockData.js             # 25 mock transactions, 6-month trend, category colors
├── pages/
│   ├── DashboardPage.jsx       # Overview page
│   └── TransactionsPage.jsx    # Full transactions page
├── index.css                   # Design system: CSS variables, dark/light themes
└── App.jsx                     # Router setup + theme application
```

---

## ✨ Features

### 1. Dashboard Overview
- **Summary Cards** — Total Balance, Income, and Expenses with animated count-up
- **Balance Trend Chart** — 6-month area chart showing balance and income over time
- **Spending Breakdown** — Donut chart of expenses by category (top 6)

### 2. Transactions
- Full table with **Date, Description, Category, Type, Amount**
- **Search** by description or category
- **Filter** by type (All / Income / Expense)
- **Sort** by any column (asc/desc) with visual indicators
- Empty state handled gracefully

### 3. Role-Based UI
Roles are toggled via a button in the sidebar — no login required.

| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Add transactions | ❌ | ✅ |
| Delete transactions | ❌ | ✅ |

### 4. Insights Section
- **Savings Rate** — calculated from income vs expenses, color-coded by health
- **Top 3 Spending Categories** — visual bar breakdown relative to total expenses
- **Monthly Comparison** — income and expenses vs previous month with % change
- **Transaction Count** — total for the current month

### 5. State Management
- **React Context API** (`AppContext`) for global state: transactions, role, theme
- **`useMemo`** for derived values (summary totals) — avoids redundant recalculations
- **Local `useState`** in `TransactionList` for ephemeral UI state (search, filters, sort)

### 6. UI / UX
- **Dark & Light theme** — toggled via sidebar, applied via `data-theme` on `<html>`
- **Responsive layout** — adapts across desktop, tablet, and mobile with hamburger menu
- **Animations** — count-up on cards, slide-up on page load, modal fade-in
- **Empty states** — transaction table shows a friendly message when no results match

---

## 🎨 Design Decisions

- **CSS Variables** for theming — switching dark/light requires only one `data-theme` attribute change
- **Glass morphism cards** — subtle `backdrop-filter` and semi-transparent backgrounds for depth
- **Recharts** for all data visualization — lightweight, composable, and performant
- **Context over Redux** — app state is shallow; Context avoids external dependencies

---

## 📦 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build tool | Vite |
| Routing | React Router v6 |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Vanilla CSS with custom properties |
| State | React Context + useState/useMemo |

---

## 🧪 Assumptions

- All data is mock/static — no backend or API calls
- Roles are simulated on the frontend for demonstration only
- Month-over-month comparison uses the `balanceTrend` mock dataset (6 months of data)
- Transactions are stored in memory; refreshing the page resets any added/deleted entries
