import { getSalesWithFilters, getAvailableFilterOptions } from '../services/salesService.js';

export const getSales = (req, res) => {
    try {
        const result = getSalesWithFilters(req.query);
        res.json(result);
    } catch (error) {
        console.error('Error fetching sales:', error);
        res.status(500).json({
            error: 'Failed to fetch sales data',
            message: error.message
        });
    }
};

export const getFilterOptions = (req, res) => {
    try {
        const options = getAvailableFilterOptions();
        res.json(options);
    } catch (error) {
        console.error('Error fetching filter options:', error);
        res.status(500).json({
            error: 'Failed to fetch filter options',
            message: error.message
        });
    }
};
