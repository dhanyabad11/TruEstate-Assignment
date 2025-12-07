# Frontend - Retail Sales Management System

Modern React-based frontend for the Retail Sales Management System with advanced filtering and search capabilities.

## Tech Stack

- React 18
- Vite
- Vanilla CSS

## Features

- Full-text search across customer name and phone number
- Multi-select filters for regions, categories, tags, and payment methods
- Age range and date range filtering
- Sorting by date, quantity, and customer name
- Pagination with 10 items per page
- Sidebar navigation
- Horizontal filter bar
- Light theme design matching Figma specifications
- Responsive layout
- Handles 1M+ records efficiently

## Components

### SearchBar
Debounced search input component that triggers search after 300ms of inactivity.

### FilterPanel
Comprehensive filter panel with:
- Multi-select dropdowns for categorical filters
- Age range inputs
- Date range inputs
- Collapsible interface
- Reset functionality

### SalesTable
Data table displaying sales transactions with:
- Responsive layout
- Loading states
- Error handling
- Empty state messaging

### SortingDropdown
Dropdown for selecting sort options:
- Date (newest/oldest first)
- Quantity (high to low / low to high)
- Customer name (A-Z / Z-A)

### Pagination
Pagination controls with:
- Previous/Next navigation
- Page number buttons
- Smart ellipsis for large page counts
- Current page indicator

## Custom Hooks

### useSalesData
Manages sales data fetching with automatic refetch on filter, search, or pagination changes.

### useFilters
Manages filter state with update and reset functionality.

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Configure API endpoint (optional):
Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

Frontend will run on port 3000 by default.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── FilterPanel.jsx
│   │   ├── Pagination.jsx
│   │   ├── SalesTable.jsx
│   │   ├── SearchBar.jsx
│   │   └── SortingDropdown.jsx
│   ├── hooks/
│   │   ├── useFilters.js
│   │   └── useSalesData.js
│   ├── services/
│   │   └── apiService.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
├── vite.config.js
└── package.json
```
