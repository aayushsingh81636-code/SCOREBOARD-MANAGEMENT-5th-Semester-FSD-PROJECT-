
import { useState } from "react";
import "./App.css";

import Teams from "./Teams";
import Players from "./player";
import Tournaments from "./Tournaments";
import Matches from "./Matches";
import Leaderboard from "./Leaderboard";
import Dashboard from "./Dashboard";
import Login from "./Login";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        Boolean(localStorage.getItem("token"))
    );

    const [activePage, setActivePage] = useState("Dashboard");

    const menuItems = [
        "Dashboard",
        "Teams",
        "Players",
        "Tournaments",
        "Matches",
        "Leaderboard"
    ];

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        setIsAuthenticated(false);
        setActivePage("Dashboard");
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }
   return (
    <div className="app-layout">

        {/* Header */}
        <header className="main-header">
            <h1>ScoreBoard Management System</h1>
            <h3>ABESEC Ghaziabad</h3>
        </header>

        {/* Dashboard Body */}
        <div className="dashboard">

            <aside className="sidebar">
                <h2>ScoreBoard</h2>
                <nav>
                    {menuItems.map((item) => (
                        <button
                            key={item}
                            className={activePage === item ? "active" : ""}
                            onClick={() => setActivePage(item)}
                        >
                            {item}
                        </button>
                    ))}
                    <button onClick={handleLogout}>Logout</button>
                </nav>
            </aside>

            <main className="main-content">
                {activePage === "Dashboard" && <Dashboard />}
                {activePage === "Teams" && <Teams />}
                {activePage === "Players" && <Players />}
                {activePage === "Tournaments" && <Tournaments />}
                {activePage === "Matches" && <Matches />}
                {activePage === "Leaderboard" && <Leaderboard />}
            </main>

        </div>

        {/* Footer */}
        <footer className="main-footer">
            <p>
                Developed & Maintained By: Aayush Singh (CSE 11) | Aaditya Verma (CSE 11)
            </p>
            <p>Full Stack Development Team</p>
            <p>© 2026 ABESEC Ghaziabad. All Rights Reserved.</p>
        </footer>

    </div>
);
}

export default App;
