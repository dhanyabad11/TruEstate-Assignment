export const applySearch = (data, searchQuery) => {
    if (!searchQuery || searchQuery.trim() === '') {
        return data;
    }

    const query = searchQuery.toLowerCase().trim();

    return data.filter(record => {
        const customerName = (record.customerName || '').toLowerCase();
        const phoneNumber = (record.phoneNumber || '').toString().toLowerCase();

        return customerName.includes(query) || phoneNumber.includes(query);
    });
};
