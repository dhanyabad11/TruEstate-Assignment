export const SortingDropdown = ({ sortBy, sortOrder, onSort }) => {
    const sortOptions = [
        { value: 'date-desc', label: 'Newest First', sortBy: 'date', sortOrder: 'desc' },
        { value: 'date-asc', label: 'Oldest First', sortBy: 'date', sortOrder: 'asc' },
        { value: 'quantity-desc', label: 'Quantity (High to Low)', sortBy: 'quantity', sortOrder: 'desc' },
        { value: 'quantity-asc', label: 'Quantity (Low to High)', sortBy: 'quantity', sortOrder: 'asc' },
        { value: 'name-asc', label: 'Customer Name (A-Z)', sortBy: 'customerName', sortOrder: 'asc' },
        { value: 'name-desc', label: 'Customer Name (Z-A)', sortBy: 'customerName', sortOrder: 'desc' }
    ];

    const currentValue = `${sortBy}-${sortOrder}`;

    const handleChange = (e) => {
        const option = sortOptions.find(opt => opt.value === e.target.value);
        if (option) {
            onSort(option.sortBy, option.sortOrder);
        }
    };

    return (
        <div className="sorting-dropdown">
            <label htmlFor="sort-select">Sort by:</label>
            <select
                id="sort-select"
                value={currentValue}
                onChange={handleChange}
                className="sort-select"
            >
                {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};
