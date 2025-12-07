import { getSalesData } from '../utils/dataLoader.js';
import { applySearch } from './searchService.js';
import { applyFilters, getFilterOptions } from './filterService.js';
import { applySort } from './sortService.js';
import { paginateData } from './paginationService.js';

export const getSalesWithFilters = (queryParams) => {
    let data = getSalesData();

    const {
        search,
        customerRegion,
        gender,
        productCategory,
        tags,
        paymentMethod,
        ageMin,
        ageMax,
        dateFrom,
        dateTo,
        sortBy,
        sortOrder,
        page,
        pageSize
    } = queryParams;

    data = applySearch(data, search);

    const filters = {
        customerRegion: customerRegion ? (Array.isArray(customerRegion) ? customerRegion : [customerRegion]) : [],
        gender: gender ? (Array.isArray(gender) ? gender : [gender]) : [],
        productCategory: productCategory ? (Array.isArray(productCategory) ? productCategory : [productCategory]) : [],
        tags: tags ? (Array.isArray(tags) ? tags : [tags]) : [],
        paymentMethod: paymentMethod ? (Array.isArray(paymentMethod) ? paymentMethod : [paymentMethod]) : [],
        ageMin,
        ageMax,
        dateFrom,
        dateTo
    };

    data = applyFilters(data, filters);

    data = applySort(data, sortBy, sortOrder);

    const result = paginateData(data, parseInt(page) || 1, parseInt(pageSize) || 10);

    return result;
};

export const getAvailableFilterOptions = () => {
    const data = getSalesData();
    return getFilterOptions(data);
};
