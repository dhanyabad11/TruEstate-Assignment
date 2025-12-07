import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { SalesTable } from './components/SalesTable';
import { Pagination } from './components/Pagination';
import { useFilters } from './hooks/useFilters';
import { useSalesData } from './hooks/useSalesData';

function App() {
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('date');
    const [sortOrder, setSortOrder] = useState('desc');
    const [page, setPage] = useState(1);

    const { filters, updateFilter, resetFilters } = useFilters();
    const { data, pagination, loading, error } = useSalesData(
        filters,
        search,
        sortBy,
        sortOrder,
        page
    );

    const handleSearch = (searchTerm) => {
        setSearch(searchTerm);
        setPage(1);
    };

    const handleFilterChange = (key, value) => {
        updateFilter(key, value);
        setPage(1);
    };

    const handleResetFilters = () => {
        resetFilters();
        setSearch('');
        setPage(1);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    return (
        <div className="app">
            <Sidebar />

            <div className="main-wrapper">
                <header className="app-header">
                    <div className="header-content">
                        <h1>Sales Management System</h1>
                        <SearchBar onSearch={handleSearch} />
                    </div>
                </header>

                <main className="app-main">
                    <FilterBar
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onReset={handleResetFilters}
                    />

                    <div className="table-container">
                        <SalesTable data={data} loading={loading} error={error} />

                        {pagination && (
                            <Pagination
                                pagination={pagination}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
