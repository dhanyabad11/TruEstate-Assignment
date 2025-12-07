# Backend - Retail Sales Management System

Backend API for the Retail Sales Management System built with Node.js and Express.

## Tech Stack

- Node.js
- Express.js
- PapaParse (CSV parsing)
- CORS

## API Endpoints

### GET /api/sales

Retrieve sales data with optional filtering, searching, sorting, and pagination.

**Query Parameters:**
- `search` - Search across customer name and phone number
- `customerRegion` - Filter by customer region (multi-select)
- `gender` - Filter by gender (multi-select)
- `productCategory` - Filter by product category (multi-select)
- `tags` - Filter by product tags (multi-select)
- `paymentMethod` - Filter by payment method (multi-select)
- `ageMin` - Minimum age filter
- `ageMax` - Maximum age filter
- `dateFrom` - Start date for date range filter
- `dateTo` - End date for date range filter
- `sortBy` - Sort field (date, quantity, customerName)
- `sortOrder` - Sort order (asc, desc)
- `page` - Page number (default: 1)
- `pageSize` - Items per page (default: 10)

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "pageSize": 10,
    "totalRecords": 100,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

### GET /api/filter-options

Retrieve available filter options from the dataset.

**Response:**
```json
{
  "customerRegion": [...],
  "gender": [...],
  "productCategory": [...],
  "tags": [...],
  "paymentMethod": [...]
}
```

### GET /health

Health check endpoint.

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Place your sales dataset at `data/sales_data.csv`

3. Start the server:

For datasets under 100k records:
```bash
npm start
```

For large datasets (1M+ records), increase Node.js memory:
```bash
node --max-old-space-size=4096 src/index.js
```

Server will run on port 5001 by default.

**Note:** The system successfully handles 1 million records with ~4GB RAM allocation. Load time is approximately 12 seconds on startup.

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   └── salesController.js
│   ├── services/
│   │   ├── filterService.js
│   │   ├── paginationService.js
│   │   ├── salesService.js
│   │   ├── searchService.js
│   │   └── sortService.js
│   ├── routes/
│   │   └── salesRoutes.js
│   ├── utils/
│   │   └── dataLoader.js
│   └── index.js
├── data/
│   └── sales_data.csv
└── package.json
```
