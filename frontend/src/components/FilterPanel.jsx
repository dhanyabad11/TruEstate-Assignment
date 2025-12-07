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

    return (
        <div className="filter-group">
            <label>{label}</label>
            <div className="multi-select">
                <button
                    className="select-trigger"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {selected.length > 0 ? `${selected.length} selected` : 'Select...'}
                    <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>
                </button>
                {isOpen && (
                    <div className="select-dropdown">
                        {options.map(option => (
                            <label key={option} className="select-option">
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

export const FilterPanel = ({ filters, onFilterChange, onReset }) => {
    const [filterOptions, setFilterOptions] = useState({
        customerRegion: [],
        gender: [],
        productCategory: [],
        tags: [],
        paymentMethod: []
    });
    const [isExpanded, setIsExpanded] = useState(true);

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

    return (
        <div className={`filter-panel ${isExpanded ? 'expanded' : 'collapsed'}`}>
            <div className="filter-header">
                <h3>Filters</h3>
                <div className="filter-actions">
                    <button onClick={onReset} className="reset-btn">Reset All</button>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="toggle-btn"
                    >
                        {isExpanded ? '−' : '+'}
                    </button>
                </div>
            </div>

            {isExpanded && (
                <div className="filter-content">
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

                    <div className="filter-group">
                        <label>Age Range</label>
                        <div className="range-inputs">
                            <input
                                type="number"
                                placeholder="Min"
                                value={filters.ageMin}
                                onChange={(e) => onFilterChange('ageMin', e.target.value)}
                                className="range-input"
                            />
                            <span>to</span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={filters.ageMax}
                                onChange={(e) => onFilterChange('ageMax', e.target.value)}
                                className="range-input"
                            />
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>Date Range</label>
                        <div className="date-inputs">
                            <input
                                type="date"
                                value={filters.dateFrom}
                                onChange={(e) => onFilterChange('dateFrom', e.target.value)}
                                className="date-input"
                            />
                            <span>to</span>
                            <input
                                type="date"
                                value={filters.dateTo}
                                onChange={(e) => onFilterChange('dateTo', e.target.value)}
                                className="date-input"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
