import { useState, useEffect } from 'react';
import { fetchFilterOptions } from '../services/apiService';

const MultiSelect = ({ label, options, selected, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = (value) => {
        const newSelected = selected.includes(value)
            ? selected.filter(item => item !== value)
            : [...selected, value];
        onChange(newSelected);
    };

    useEffect(() => {
        const handleClickOutside = () => setIsOpen(false);
        if (isOpen) {
            document.addEventListener('click', handleClickOutside);
            return () => document.removeEventListener('click', handleClickOutside);
        }
    }, [isOpen]);

    return (
        <div className="filter-item">
            <label>{label}</label>
            <div className="multi-select">
                <button
                    className="select-trigger"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(!isOpen);
                    }}
                >
                    <span>{selected.length > 0 ? `${selected.length} selected` : 'All'}</span>
                    <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>
                </button>
                {isOpen && (
                    <div className="select-dropdown">
                        {options.map(option => (
                            <label key={option} className="select-option" onClick={(e) => e.stopPropagation()}>
                                <input
                                    type="checkbox"
                                    checked={selected.includes(option)}
                                    onChange={() => handleToggle(option)}
                                />
                                <span>{option}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export const FilterBar = ({ filters, onFilterChange, onReset }) => {
    const [filterOptions, setFilterOptions] = useState({
        customerRegion: [],
        gender: [],
        productCategory: [],
        tags: [],
        paymentMethod: []
    });

    useEffect(() => {
        const loadOptions = async () => {
            try {
                const options = await fetchFilterOptions();
                setFilterOptions(options);
            } catch (err) {
                console.error('Failed to load filter options:', err);
            }
        };
        loadOptions();
    }, []);

    const sortOptions = [
        { value: 'date-desc', label: 'Newest First' },
        { value: 'date-asc', label: 'Oldest First' },
        { value: 'quantity-desc', label: 'Quantity (High to Low)' },
        { value: 'quantity-asc', label: 'Quantity (Low to High)' },
        { value: 'name-asc', label: 'Customer Name (A-Z)' },
        { value: 'name-desc', label: 'Customer Name (Z-A)' }
    ];

    return (
        <div className="filters-bar">
            <MultiSelect
                label="Customer Region"
                options={filterOptions.customerRegion}
                selected={filters.customerRegion}
                onChange={(value) => onFilterChange('customerRegion', value)}
            />

            <MultiSelect
                label="Gender"
                options={filterOptions.gender}
                selected={filters.gender}
                onChange={(value) => onFilterChange('gender', value)}
            />

            <div className="filter-item">
                <label>Age Range</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input
                        type="number"
                        placeholder="Min"
                        value={filters.ageMin}
                        onChange={(e) => onFilterChange('ageMin', e.target.value)}
                        className="filter-input"
                        style={{ width: '70px' }}
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        value={filters.ageMax}
                        onChange={(e) => onFilterChange('ageMax', e.target.value)}
                        className="filter-input"
                        style={{ width: '70px' }}
                    />
                </div>
            </div>

            <MultiSelect
                label="Product Category"
                options={filterOptions.productCategory}
                selected={filters.productCategory}
                onChange={(value) => onFilterChange('productCategory', value)}
            />

            <MultiSelect
                label="Tags"
                options={filterOptions.tags}
                selected={filters.tags}
                onChange={(value) => onFilterChange('tags', value)}
            />

            <MultiSelect
                label="Payment Method"
                options={filterOptions.paymentMethod}
                selected={filters.paymentMethod}
                onChange={(value) => onFilterChange('paymentMethod', value)}
            />

            <div className="filter-item">
                <label>Date Range</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input
                        type="date"
                        value={filters.dateFrom}
                        onChange={(e) => onFilterChange('dateFrom', e.target.value)}
                        className="filter-input"
                        style={{ width: '130px' }}
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>to</span>
                    <input
                        type="date"
                        value={filters.dateTo}
                        onChange={(e) => onFilterChange('dateTo', e.target.value)}
                        className="filter-input"
                        style={{ width: '130px' }}
                    />
                </div>
            </div>

            <div className="filter-actions">
                <button onClick={onReset} className="reset-btn">Reset Filters</button>
            </div>
        </div>
    );
};
