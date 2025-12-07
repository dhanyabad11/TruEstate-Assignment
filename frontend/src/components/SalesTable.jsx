export const SalesTable = ({ data, loading, error }) => {
    if (loading) {
        return (
            <div className="table-state">
                <div className="loader"></div>
                <p>Loading sales data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="table-state error">
                <p>Error: {error}</p>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="table-state">
                <p>No sales records found.</p>
                <p className="hint">Try adjusting your search or filters.</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="sales-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Final Amount</th>
                        <th>Payment</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((record) => (
                        <tr key={record.id}>
                            <td>{record.date}</td>
                            <td>
                                <div className="customer-info">
                                    <span className="customer-name">{record.customerName}</span>
                                    <span className="customer-meta">{record.gender}, {record.age}y</span>
                                </div>
                            </td>
                            <td>{record.phoneNumber}</td>
                            <td>
                                <div className="product-info">
                                    <span className="product-name">{record.productName}</span>
                                    <span className="product-brand">{record.brand}</span>
                                </div>
                            </td>
                            <td>
                                <span className="category-badge">{record.productCategory}</span>
                            </td>
                            <td className="quantity">{record.quantity}</td>
                            <td className="amount">₹{record.finalAmount?.toFixed(2)}</td>
                            <td>
                                <span className="payment-badge">{record.paymentMethod}</span>
                            </td>
                            <td>
                                <span className={`status-badge status-${record.orderStatus?.toLowerCase()}`}>
                                    {record.orderStatus}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
