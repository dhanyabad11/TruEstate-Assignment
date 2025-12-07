import { useState, useEffect } from 'react';
import { fetchSalesData } from '../services/apiService';

export const useSalesData = (filters, search, sortBy, sortOrder, page) => {
    const [data, setData] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            setError(null);

            try {
                const params = {
                    search,
                    sortBy,
                    sortOrder,
                    page,
                    pageSize: 10,
                    ...filters
                };

                const result = await fetchSalesData(params);
                setData(result.data);
                setPagination(result.pagination);
            } catch (err) {
                setError(err.message);
                setData([]);
                setPagination(null);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [filters, search, sortBy, sortOrder, page]);

    return { data, pagination, loading, error };
};
