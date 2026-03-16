# 🚀 FlowFund — Personal Finance Dashboard

A modern, full-featured personal finance dashboard built with React. Track expenses, manage budgets, visualize spending habits, and take control of your financial life — all in one beautiful interface.

> **Done by Malik Obaid Ur Rehman** — Codematics Internship Task 10

---

## 📸 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** (Vite) | Frontend framework |
| **TailwindCSS v4** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Recharts** | Charts & data visualization |
| **React Router v7** | Client-side routing |
| **React Icons** | Icon library |
| **React Context API** | Global state management |
| **LocalStorage** | Data persistence |

---

## ✨ Features

### Landing Page
- Storytelling hero section with animated dashboard mockup
- Problem/Solution narrative flow
- Scroll-triggered feature slideshow with alternating layouts
- Interactive data visualization preview
- Budget tracking demo section
- Benefits showcase
- Call-to-action with gradient background
- Responsive footer with social links

### Dashboard Application
- **Overview** — Summary cards (balance, income, expense, savings rate) with hover-lift effects
- **Transactions** — Full CRUD (add, edit, delete) with debounced search (300ms) and category filter
- **Budgets** — Category-based budget limits with animated progress bars and overspend warnings
- **Analytics** — Income vs Expense bar charts, top spending categories, and financial insights
- **Reports** — CSV export of transaction data
- **Settings** — Theme toggle and notification preferences

### Core Functionality
- ✅ **Dark / Light Mode** — Full theme toggle with localStorage persistence
- ✅ **Undo / Redo** — Transaction history stack with Ctrl+Z / Ctrl+Y keyboard shortcuts
- ✅ **Debounced Search** — 300ms delay, filters by title, category, and notes
- ✅ **LocalStorage Persistence** — All data survives page refresh
- ✅ **Responsive Design** — Works on mobile, tablet, and desktop
- ✅ **Empty States** — Friendly UI when no data exists
- ✅ **Custom Chart Tooltips** — Dark-themed tooltips with smooth animations

---

## 🛠️ Project Setup

### Prerequisites
- **Node.js** v18+ 
- **npm** v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/malikobaidurrehmanofficial/Codematics-Internship-Task10.git

# Navigate to the project directory
cd Codematics-Internship-Task10/flow-fund

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be output to the `dist/` directory.

---

## 📁 Project Structure

```
flow-fund/
├── public/
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── AddTransactionModal.jsx
│   │   └── landing/
│   │       ├── Navbar.jsx
│   │       ├── HeroSection.jsx
│   │       ├── ProblemSection.jsx
│   │       ├── SolutionSection.jsx
│   │       ├── FeatureSlideshow.jsx
│   │       ├── DashboardShowcase.jsx
│   │       ├── DataVisualization.jsx
│   │       ├── BudgetSection.jsx
│   │       ├── Benefits.jsx
│   │       ├── CTA.jsx
│   │       └── Footer.jsx
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── FinanceContext.jsx
│   ├── layout/
│   │   └── DashboardLayout.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   ├── Budgets.jsx
│   │   ├── Analytics.jsx
│   │   ├── Reports.jsx
│   │   └── Settings.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 👤 Author

**Malik Obaid Ur Rehman**

- GitHub: [@malikobaidurrehmanofficial](https://github.com/malikobaidurrehmanofficial)
- Twitter: [@_MORofficial](https://x.com/_MORofficial)
- LinkedIn: [Malik Obaid Ur Rehman](https://www.linkedin.com/in/malik-obaid-ur-rehman-522703280/)

---

## 📄 License

This project is part of the **Codematics Internship Program — Task 10**.
