/**
 * Create the topbar utilities
 */

import {Search, Bell, Settings, User} from "lucide-react";

import "../general/Topbar.css";

// declare what topbar needs
interface TopbarProps {
    pageTitle: string;
}

// Create topbar
function Topbar({ pageTitle }: TopbarProps) {
    return (
        <header className="topbar">
            <div className="topbar-title">
                <h2>{pageTitle}</h2>
            </div>

            <div className="topbar-actions">
                <button className="icon-button" title="Search">
                    <Search size={19} />
                </button>

                <button className="icon-button" title="Notifications">
                    <Bell size={19} />
                </button>

                <button className="icon-button" title="Settings">
                    <Settings size={19} />
                </button>

                <div className="profile-button">
                    <User size={18} />
                </div>
            </div>
        </header>
    );
}

export default Topbar;