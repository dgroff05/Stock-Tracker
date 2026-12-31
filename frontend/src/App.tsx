import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";
import Analytics from "./pages/Analytics";
import Transactions from "./pages/Transactions";

// Import all  CSS styling under one file import
import "../src/css/index.css";

function App() {
    const [collapsed, setCollapsed] = useState(false);
    const [activePage, setActivePage] = useState("Dashboard");

    return (
        <div className="app-layout">

            <title>Stock Tracker</title>

            <Sidebar
                collapsed={collapsed}
                onToggle={() => setCollapsed(!collapsed)}
                activePage={activePage}
                onNavigate={setActivePage}
            />

            <main className="main-content">
                <Topbar pageTitle={activePage} />

                <div className="page-content">
                    {activePage === "Dashboard" ? (
                        <Dashboard />
                    ) : activePage === "Portfolio" ? (
                        <Portfolio />
                    ) : activePage === "Analytics" ? (
                        <Analytics />
                    ) : activePage === "Transactions" ? (
                        <Transactions />
                    ) : (
                        <div className="coming-soon">
                            <h1>{activePage}</h1>
                            <p>This page is coming soon.</p>
                        </div>
                    )}
                </div>
            </main>

        </div>
    );
}

export default App;