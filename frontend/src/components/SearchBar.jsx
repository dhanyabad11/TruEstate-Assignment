import { useState, useEffect } from 'react';

export const SearchBar = ({ onSearch }) => {
    const [searchValue, setSearchValue] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(searchValue);
        }, 300);

        return () => clearTimeout(timer);
    }, [searchValue, onSearch]);

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search by customer name or phone number..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="search-input"
            />
            <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
};
