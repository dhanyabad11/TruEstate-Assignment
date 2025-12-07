# System Architecture

## Backend Architecture

### Overview
The backend follows a layered architecture pattern with clear separation of concerns. Built with Express.js, it provides RESTful API endpoints for sales data management with in-memory data processing for optimal performance.

### Architecture Layers

#### 1. Entry Point (index.js)
- Express server initialization
- Middleware configuration (CORS, JSON parsing)
- Route registration
- Data loader initialization
- Server startup

#### 2. Routes Layer
**Location:** `src/routes/`

Routes define API endpoints and map them to controller functions.

- **salesRoutes.js:** Defines `/api/sales` and `/api/filter-options` endpoints

#### 3. Controllers Layer
**Location:** `src/controllers/`

Controllers handle HTTP requests and responses. They extract query parameters, call appropriate services, and format responses.

- **salesController.js:**
  - `getSales()` - Handles sales data retrieval with query parameters
  - `getFilterOptions()` - Returns available filter options
  - Error handling and response formatting

#### 4. Services Layer
**Location:** `src/services/`

Services contain business logic. Each service has a single responsibility and can be composed with others.

- **salesService.js:**
  - Orchestrates search, filter, sort, and pagination
  - Composes individual service operations
  - Main entry point for data processing

- **searchService.js:**
  - `applySearch()` - Case-insensitive full-text search
  - Searches across customer name and phone number fields

- **filterService.js:**
  - `applyFilters()` - Multi-select and range filtering
  - `getFilterOptions()` - Extracts unique filter values from dataset
  - Handles regions, gender, categories, tags, payment methods, age ranges, date ranges

- **sortService.js:**
  - `applySort()` - Sorting by date, quantity, or customer name
  - Handles ascending and descending order
  - Type-aware sorting (dates, numbers, strings)

- **paginationService.js:**
  - `paginateData()` - Slices data into pages
  - Calculates pagination metadata
  - Returns current page data and navigation info

#### 5. Utilities Layer
**Location:** `src/utils/`

Utilities provide supporting functionality.

- **dataLoader.js:**
  - CSV file reading and parsing
  - Data normalization and type conversion
  - In-memory data storage
  - Field name mapping for flexibility

### Data Flow

1. Client sends HTTP request to `/api/sales` with query parameters
2. Express routes request to `salesController.getSales()`
3. Controller extracts query parameters and calls `salesService.getSalesWithFilters()`
4. Sales service orchestrates:
   - Search service filters by search query
   - Filter service applies all active filters
   - Sort service orders results
   - Pagination service divides into pages
5. Controller receives processed data and pagination metadata
6. Response sent to client as JSON

### Error Handling

- Try-catch blocks in controllers
- Error messages with status codes
- Graceful handling of missing data files
- Validation of inputs (dates, numbers, arrays)

---

## Frontend Architecture

### Overview
The frontend is built with React and follows a component-based architecture. It uses custom hooks for state management and a service layer for API communication.

### Architecture Layers

#### 1. Entry Point (main.jsx)
- React application initialization
- Root component rendering
- Global styles import

#### 2. Root Component (App.jsx)
Main application orchestrator that:
- Manages global state (search, filters, sorting, pagination)
- Coordinates communication between components
- Handles state updates and side effects

#### 3. Components Layer
**Location:** `src/components/`

Reusable UI components with single responsibilities.

- **SearchBar.jsx:**
  - Controlled input with local state
  - Debounced onChange (300ms delay)
  - Callback to parent on search term change

- **FilterPanel.jsx:**
  - Collapsible panel with toggle
  - Multi-select dropdowns for categorical filters
  - Range inputs for age and dates
  - Reset functionality
  - Fetches filter options on mount

- **SortingDropdown.jsx:**
  - Dropdown with predefined sort options
  - Maps selection to sortBy and sortOrder values
  - Triggers callback on change

- **SalesTable.jsx:**
  - Responsive table with fixed header
  - Loading state with spinner
  - Error state with message
  - Empty state with helpful text
  - Formatted data display (dates, currency, badges)

- **Pagination.jsx:**
  - Previous/Next buttons with disabled states
  - Page number buttons with ellipsis for large counts
  - Active page highlighting
  - Current page indicator

#### 4. Hooks Layer
**Location:** `src/hooks/`

Custom hooks encapsulate stateful logic and side effects.

- **useSalesData.js:**
  - Fetches sales data when dependencies change
  - Manages loading, error, and data states
  - Triggers API call on filter, search, sort, or page change
  - Returns data, pagination metadata, loading, and error states

- **useFilters.js:**
  - Manages filter state object
  - Provides updateFilter function for individual filter changes
  - Provides resetFilters function to clear all filters

#### 5. Services Layer
**Location:** `src/services/`

Services handle external communication.

- **apiService.js:**
  - `fetchSalesData()` - GET /api/sales with query string
  - `fetchFilterOptions()` - GET /api/filter-options
  - Query string building from parameters
  - Error handling for failed requests

#### 6. Styles Layer
**Location:** `src/styles/`

Global styles and design system.

- **index.css:**
  - CSS custom properties for design tokens
  - Component styles
  - Responsive breakpoints
  - Animations and transitions
  - Dark theme implementation

### Data Flow

1. User interacts with UI (search, filter, sort, paginate)
2. Event handlers in components update state in App.jsx
3. State changes trigger useSalesData hook
4. Hook calls apiService with current parameters
5. API service builds query string and fetches from backend
6. Response updates local state (data, pagination, loading, error)
7. Components re-render with new data
8. UI updates to reflect changes

### State Management

State is managed at the App level and passed down to components:
- **Search:** String state for search query
- **Filters:** Object with arrays and strings for various filters
- **Sorting:** sortBy and sortOrder strings
- **Pagination:** Current page number

Components are controlled - they receive values and callbacks as props.

---

## Module Responsibilities

### Backend Modules

| Module | Responsibility |
|--------|---------------|
| index.js | Server setup, middleware, routing |
| dataLoader.js | CSV parsing, data loading |
| salesController.js | HTTP request/response handling |
| salesService.js | Business logic orchestration |
| searchService.js | Full-text search implementation |
| filterService.js | Multi-select and range filtering |
| sortService.js | Data sorting |
| paginationService.js | Data pagination |
| salesRoutes.js | API endpoint definitions |

### Frontend Modules

| Module | Responsibility |
|--------|---------------|
| main.jsx | React app initialization |
| App.jsx | State management, component orchestration |
| SearchBar.jsx | Search input with debouncing |
| FilterPanel.jsx | Filter UI and interactions |
| SortingDropdown.jsx | Sort option selection |
| SalesTable.jsx | Data display with states |
| Pagination.jsx | Page navigation |
| useSalesData.js | Data fetching logic |
| useFilters.js | Filter state management |
| apiService.js | Backend API communication |
| index.css | Global styles and design system |

---

## Folder Structure

### Backend
```
backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── services/         # Business logic
│   ├── routes/          # API routes
│   ├── utils/           # Utilities (data loading)
│   └── index.js         # Server entry point
├── data/                # Dataset storage
│   └── sales_data.csv
├── package.json
└── README.md
```

### Frontend
```
frontend/
├── src/
│   ├── components/      # React components
│   ├── hooks/          # Custom hooks
│   ├── services/       # API services
│   ├── styles/         # CSS files
│   ├── App.jsx         # Root component
│   └── main.jsx        # Entry point
├── public/             # Static assets
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── package.json
└── README.md
```

---

## Design Decisions

### Backend

1. **In-Memory Processing:** Data is loaded into memory at startup for fast query processing. Suitable for datasets that fit in memory (up to millions of records on modern servers).

2. **Service Composition:** Each operation (search, filter, sort, paginate) is a separate service. This allows:
   - Independent testing
   - Easy modification
   - Reusability
   - Clear responsibilities

3. **Sequential Processing:** Operations are applied in order (search → filter → sort → paginate) to progressively narrow results.

4. **Type Handling:** Data loader normalizes types (numbers, dates) at load time for consistent processing.

### Frontend

1. **Custom Hooks:** State logic is extracted into hooks for:
   - Reusability across components
   - Separation of concerns
   - Testability

2. **Debounced Search:** 300ms debounce prevents excessive API calls while typing.

3. **Controlled Components:** All form inputs are controlled for predictable state management.

4. **Optimistic Rendering:** Loading states provide immediate feedback while data fetches.

5. **CSS Variables:** Design tokens in CSS custom properties enable consistent theming and easy customization.

---

## Scalability Considerations

### Current Implementation
- In-memory data processing
- Synchronous operations
- Single-threaded Node.js

### Future Enhancements
- Database integration (PostgreSQL, MongoDB)
- Indexed search (Elasticsearch)
- Query optimization
- Caching layer (Redis)
- Horizontal scaling with load balancers
- WebSocket for real-time updates
- Server-side rendering for SEO
