# Retail Sales Management System

A full-stack web application for managing and analyzing retail sales data with advanced search, filtering, sorting, and pagination capabilities.

## Overview

Production-grade retail sales management system built with modern web technologies. Features comprehensive data filtering, real-time search, multi-dimensional sorting, and efficient pagination. Designed for scalability and maintainability with clean architecture and separation of concerns.

## Tech Stack

**Backend:**
- Node.js with Express.js
- PapaParse for CSV parsing
- In-memory data processing

**Frontend:**
- React 18
- Vite
- Vanilla CSS with modern design system

## Search Implementation Summary

Full-text search implemented with case-insensitive matching across:
- Customer Name
- Phone Number

Search uses debounced input (300ms) to optimize API calls. Backend performs string matching on lowercased values for consistent results. Search maintains active filters and sorting state.

## Filter Implementation Summary

Multi-select and range-based filtering for:
- **Multi-select filters:** Customer Region, Gender, Product Category, Tags, Payment Method
- **Range filters:** Age (min/max), Date (from/to)

Filters work independently and in combination. Backend applies filters sequentially, only processing records that match all active filter criteria. Multi-select filters use array inclusion checks. Range filters validate and apply boundary conditions. All filters preserve search and sort states.

## Sorting Implementation Summary

Sorting available for:
- **Date:** Newest/Oldest first (default: newest)
- **Quantity:** High to Low / Low to High
- **Customer Name:** A-Z / Z-A

Backend implements stable sorting with proper type handling for dates, numbers, and strings. Null values are handled gracefully. Sorting maintains active search and filter states.

## Pagination Implementation Summary

Fixed page size of 10 items per page. Includes:
- Previous/Next navigation
- Direct page number access
- Smart ellipsis for large page counts
- Current page and total pages indicator

Backend implements offset-based pagination with metadata including total records, total pages, and navigation flags. Pagination state persists across search, filter, and sort operations. Page resets to 1 when filters or search change.

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Place sales dataset at `backend/data/sales_data.csv`

4. Start the server:
```bash
npm start
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

### Full Application

To run both backend and frontend:

1. Open two terminal windows
2. In terminal 1: Start backend (see Backend Setup)
3. In terminal 2: Start frontend (see Frontend Setup)
4. Access application at `http://localhost:3000`

## Project Structure

```
TruEstate/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── salesController.js
│   │   ├── services/
│   │   │   ├── filterService.js
│   │   │   ├── paginationService.js
│   │   │   ├── salesService.js
│   │   │   ├── searchService.js
│   │   │   └── sortService.js
│   │   ├── routes/
│   │   │   └── salesRoutes.js
│   │   ├── utils/
│   │   │   └── dataLoader.js
│   │   └── index.js
│   ├── data/
│   │   └── sales_data.csv
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterPanel.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── SalesTable.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── SortingDropdown.jsx
│   │   ├── hooks/
│   │   │   ├── useFilters.js
│   │   │   └── useSalesData.js
│   │   ├── services/
│   │   │   └── apiService.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
├── docs/
│   └── architecture.md
│
└── README.md
```

## API Endpoints

### GET /api/sales
Retrieve filtered, searched, sorted, and paginated sales data.

### GET /api/filter-options
Retrieve available filter options from dataset.

### GET /health
Health check endpoint.

## Features

- Real-time search with debouncing
- Multi-select categorical filters
- Age and date range filtering
- Multi-dimensional sorting
- Efficient pagination
- Responsive design
- Modern dark theme UI
- Loading and error states
- Empty state handling

## Development

Built with clean code principles:
- Modular architecture
- Separation of concerns
- Reusable components
- Custom hooks for state management
- Service-based API layer
- No duplicate logic
- Predictable state management
