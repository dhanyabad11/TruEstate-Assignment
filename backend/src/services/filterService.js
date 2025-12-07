const parseDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? null : date;
};

export const applyFilters = (data, filters) => {
    let filtered = [...data];

    if (filters.customerRegion && filters.customerRegion.length > 0) {
        filtered = filtered.filter(record =>
            filters.customerRegion.includes(record.customerRegion)
        );
    }

    if (filters.gender && filters.gender.length > 0) {
        filtered = filtered.filter(record =>
            filters.gender.includes(record.gender)
        );
    }

    if (filters.productCategory && filters.productCategory.length > 0) {
        filtered = filtered.filter(record =>
            filters.productCategory.includes(record.productCategory)
        );
    }

    if (filters.tags && filters.tags.length > 0) {
        filtered = filtered.filter(record => {
            const recordTags = record.tags ? record.tags.split(',').map(t => t.trim()) : [];
            return filters.tags.some(tag => recordTags.includes(tag));
        });
    }

    if (filters.paymentMethod && filters.paymentMethod.length > 0) {
        filtered = filtered.filter(record =>
            filters.paymentMethod.includes(record.paymentMethod)
        );
    }

    if (filters.ageMin !== undefined && filters.ageMin !== null && filters.ageMin !== '') {
        const minAge = parseInt(filters.ageMin);
        if (!isNaN(minAge)) {
            filtered = filtered.filter(record =>
                record.age !== null && record.age >= minAge
            );
        }
    }

    if (filters.ageMax !== undefined && filters.ageMax !== null && filters.ageMax !== '') {
        const maxAge = parseInt(filters.ageMax);
        if (!isNaN(maxAge)) {
            filtered = filtered.filter(record =>
                record.age !== null && record.age <= maxAge
            );
        }
    }

    if (filters.dateFrom) {
        const fromDate = parseDate(filters.dateFrom);
        if (fromDate) {
            filtered = filtered.filter(record => {
                const recordDate = parseDate(record.date);
                return recordDate && recordDate >= fromDate;
            });
        }
    }

    if (filters.dateTo) {
        const toDate = parseDate(filters.dateTo);
        if (toDate) {
            filtered = filtered.filter(record => {
                const recordDate = parseDate(record.date);
                return recordDate && recordDate <= toDate;
            });
        }
    }

    return filtered;
};

export const getFilterOptions = (data) => {
    const options = {
        customerRegion: new Set(),
        gender: new Set(),
        productCategory: new Set(),
        tags: new Set(),
        paymentMethod: new Set()
    };

    data.forEach(record => {
        if (record.customerRegion) options.customerRegion.add(record.customerRegion);
        if (record.gender) options.gender.add(record.gender);
        if (record.productCategory) options.productCategory.add(record.productCategory);
        if (record.paymentMethod) options.paymentMethod.add(record.paymentMethod);

        if (record.tags) {
            const recordTags = record.tags.split(',').map(t => t.trim());
            recordTags.forEach(tag => options.tags.add(tag));
        }
    });

    return {
        customerRegion: Array.from(options.customerRegion).sort(),
        gender: Array.from(options.gender).sort(),
        productCategory: Array.from(options.productCategory).sort(),
        tags: Array.from(options.tags).sort(),
        paymentMethod: Array.from(options.paymentMethod).sort()
    };
};
