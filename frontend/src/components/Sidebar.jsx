export const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: '📊', active: false },
        { name: 'Sales Report', icon: '📈', active: true },
        { name: 'Stores', icon: '🏪', active: false },
        { name: 'Inventory', icon: '📦', active: false },
        { name: 'Customers', icon: '👥', active: false },
        { name: 'Invoices', icon: '🧾', active: false },
        { name: 'Reorder', icon: '🔄', active: false },
        { name: 'Expired', icon: '⏰', active: false },
        { name: 'Low Inventory', icon: '📉', active: false },
        { name: 'Assistance Required', icon: '❓', active: false },
        { name: 'New Product', icon: '✨', active: false },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-title">TruEstate</div>
                <div className="sidebar-subtitle">Sales Management</div>
            </div>
            <nav>
                <ul className="sidebar-nav">
                    {menuItems.map((item) => (
                        <li key={item.name} className="sidebar-nav-item">
                            <a
                                href="#"
                                className={`sidebar-nav-link ${item.active ? 'active' : ''}`}
                                onClick={(e) => e.preventDefault()}
                            >
                                <span className="sidebar-nav-icon">{item.icon}</span>
                                <span>{item.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};
