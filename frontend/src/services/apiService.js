const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const buildQueryString = (params) => {
    const searchParams = new URLSearchParams();

    Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== undefined && value !== null && value !== '') {
            if (Array.isArray(value)) {
                value.forEach(v => searchParams.append(key, v));
            } else {
                searchParams.append(key, value);
            }
        }
    });

    return searchParams.toString();
};

export const fetchSalesData = async (params) => {
    const queryString = buildQueryString(params);
    const url = `${API_BASE_URL}/sales?${queryString}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Failed to fetch sales data');
    }

    return response.json();
};

export const fetchFilterOptions = async () => {
    const response = await fetch(`${API_BASE_URL}/filter-options`);

    if (!response.ok) {
        throw new Error('Failed to fetch filter options');
    }

    return response.json();
};
