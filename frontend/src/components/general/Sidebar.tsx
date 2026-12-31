/**
 * Create the sidebar navigation for the GUI
 */

import {
    LayoutDashboard,
    BriefcaseBusiness,
    ChartNoAxesCombined,
    ArrowLeftRight,
    Search,
    Eye,
    Bell,
    FileChartColumn,
    Settings,
    ChevronLeft
} from "lucide-react";

import "../general/Sidebar.css";

/**
 * Sets the information the sidebar will need
 */
interface sidebarProps {
    collapsed: boolean;
    onToggle: () => void;
    activePage: string;
    onNavigate: (page: string) => void;
}

/**
 * Function to control sidebar navigation
 * @param collapsed 
 * @param onToggle 
 * @param activePage 
 * @param onNavigate 
 */
function Sidebar({
    collapsed,
    onToggle,
    activePage,
    onNavigate
}: sidebarProps) {

    // Create workspace pages section
    const workspace = [
        {name: "Dashboard", icon: LayoutDashboard},
        {name: "Portfolio", icon: BriefcaseBusiness},
        {name: "Analytics", icon: ChartNoAxesCombined},
        {name: "Transactions", icon: ArrowLeftRight}
    ]

    // Create market pages section
    const market = [
        {name: "Explore Stocks", icon: Search},
        {name: "Watchlist", icon: Eye},
        {name: "Price Alerts", icon: Bell}
    ]

    // Create preferences section
    const preferences = [
        {name: "Reports", icon: FileChartColumn},
        {name: "Settings", icon: Settings}
    ]

    // function to format sidebar sections
    const renderSection = (
        title: string,
        items: typeof workspace
    ) => (
        <div className="nav-section">
            {!collapsed && (
                <p className="nav-section-title">{title}</p>
            )}

            {items.map((item) => {
                    const Icon = item.icon;
                    const active = activePage === item.name;

                    return (
                        <button
                            key={item.name}
                            className={`nav-item ${active ? "active" : ""}`}
                            onClick={() => onNavigate(item.name)}
                            title={collapsed ? item.name : undefined}
                        >
                            <Icon size={19} />
                            {!collapsed && <span>{item.name}</span>}
                        </button>
                    );
                })}
        </div>
    );

    // returns the constructed sidebar
    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <ChartNoAxesCombined size={21} />
                </div>

                {!collapsed && <span>Stock Tracker</span>}

                <button
                    className="sidebar-toggle"
                    onClick={onToggle}
                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    <ChevronLeft
                        size={18}
                        className={collapsed ? "rotated" : ""}
                    />
                </button>
            </div>

            <nav className="sidebar-nav">
                {renderSection("WORKSPACE", workspace)}
                {renderSection("MARKET", market)}
                {renderSection("PREFERENCES", preferences)}
            </nav>

    </aside>
    );
}

export default Sidebar;