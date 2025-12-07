import { useState } from 'react';

export const useFilters = () => {
    const [filters, setFilters] = useState({
        customerRegion: [],
        gender: [],
        productCategory: [],
        tags: [],
        paymentMethod: [],
        ageMin: '',
        ageMax: '',
        dateFrom: '',
        dateTo: ''
    });

    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const resetFilters = () => {
        setFilters({
            customerRegion: [],
            gender: [],
            productCategory: [],
            tags: [],
            paymentMethod: [],
            ageMin: '',
            ageMax: '',
            dateFrom: '',
            dateTo: ''
        });
    };

    return { filters, updateFilter, resetFilters };
};
