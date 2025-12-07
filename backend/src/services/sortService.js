const parseDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? null : date;
};

export const applySort = (data, sortBy, sortOrder = 'desc') => {
    const sorted = [...data];

    if (!sortBy) {
        return sorted;
    }

    sorted.sort((a, b) => {
        let aValue, bValue;

        switch (sortBy) {
            case 'date':
                aValue = parseDate(a.date);
                bValue = parseDate(b.date);
                if (!aValue && !bValue) return 0;
                if (!aValue) return 1;
                if (!bValue) return -1;
                return sortOrder === 'desc'
                    ? bValue.getTime() - aValue.getTime()
                    : aValue.getTime() - bValue.getTime();

            case 'quantity':
                aValue = a.quantity || 0;
                bValue = b.quantity || 0;
                return sortOrder === 'desc'
                    ? bValue - aValue
                    : aValue - bValue;

            case 'customerName':
                aValue = (a.customerName || '').toLowerCase();
                bValue = (b.customerName || '').toLowerCase();
                if (sortOrder === 'desc') {
                    return bValue.localeCompare(aValue);
                }
                return aValue.localeCompare(bValue);

            default:
                return 0;
        }
    });

    return sorted;
};
