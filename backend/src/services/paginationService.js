export const paginateData = (data, page = 1, pageSize = 10) => {
    const totalRecords = data.length;
    const totalPages = Math.ceil(totalRecords / pageSize);
    const currentPage = Math.max(1, Math.min(page, totalPages || 1));

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    const paginatedData = data.slice(startIndex, endIndex);

    return {
        data: paginatedData,
        pagination: {
            currentPage,
            pageSize,
            totalRecords,
            totalPages,
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1
        }
    };
};
