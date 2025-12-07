export const Pagination = ({ pagination, onPageChange }) => {
    if (!pagination) return null;

    const { currentPage, totalPages, hasPreviousPage, hasNextPage } = pagination;

    const generatePageNumbers = () => {
        const pages = [];
        const maxVisible = 5;

        let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(totalPages, startPage + maxVisible - 1);

        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return pages;
    };

    const pageNumbers = generatePageNumbers();

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={!hasPreviousPage}
                className="pagination-btn"
            >
                Previous
            </button>

            <div className="page-numbers">
                {pageNumbers[0] > 1 && (
                    <>
                        <button onClick={() => onPageChange(1)} className="page-btn">1</button>
                        {pageNumbers[0] > 2 && <span className="ellipsis">...</span>}
                    </>
                )}

                {pageNumbers.map(page => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        className={`page-btn ${page === currentPage ? 'active' : ''}`}
                    >
                        {page}
                    </button>
                ))}

                {pageNumbers[pageNumbers.length - 1] < totalPages && (
                    <>
                        {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && <span className="ellipsis">...</span>}
                        <button onClick={() => onPageChange(totalPages)} className="page-btn">{totalPages}</button>
                    </>
                )}
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={!hasNextPage}
                className="pagination-btn"
            >
                Next
            </button>

            <div className="pagination-info">
                Page {currentPage} of {totalPages}
            </div>
        </div>
    );
};
