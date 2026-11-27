
import { useEffect, useState } from "react";
import { authFetch } from "./api";
const API_URL = "http://localhost:5000/api";

function Dashboard() {
    const [stats, setStats] = useState({
        teams: 0,
        players: 0,
        tournaments: 0,
        matches: 0,
        completedMatches: 0
    });

    const [recentMatches, setRecentMatches] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [teamsRes, playersRes, tournamentsRes, matchesRes] =
                    await Promise.all([
                      authFetch(`${API_URL}/teams`),
authFetch(`${API_URL}/players`),
authFetch(`${API_URL}/tournaments`),
authFetch(`${API_URL}/matches`)
                    ]);

                if (
                    !teamsRes.ok || !playersRes.ok ||
                    !tournamentsRes.ok || !matchesRes.ok
                ) {
                    throw new Error("Unable to load dashboard data");
                }

                const teams = await teamsRes.json();
                const players = await playersRes.json();
                const tournaments = await tournamentsRes.json();
                const matches = await matchesRes.json();

                setStats({
                    teams: teams.length,
                    players: players.length,
                    tournaments: tournaments.length,
                    matches: matches.length,
                    completedMatches: matches.filter(
                        match => match.status === "Completed"
                    ).length
                });

                const sortedMatches = [...matches].sort(
                    (a, b) =>
                        new Date(b.matchDate) - new Date(a.matchDate)
                );

                setRecentMatches(sortedMatches.slice(0, 3));

            } catch (error) {
                console.error("Dashboard error:", error);
            }
        };

        fetchStats();
    }, []);

    const cards = [
        { title: "Total Teams", value: stats.teams },
        { title: "Total Players", value: stats.players },
        { title: "Total Tournaments", value: stats.tournaments },
        { title: "Total Matches", value: stats.matches },
        { title: "Completed Matches", value: stats.completedMatches }
    ];

    return (
        <div className="page-section">
            <h1>Dashboard</h1>
            <p>Welcome to the Scoreboard Management System.</p>

            {/* Statistics Cards */}
            <div className="stats-container">
                {cards.map((card) => (
                    <div className="stat-card" key={card.title}>
                        <h3>{card.title}</h3>
                        <h2>{card.value}</h2>
                    </div>
                ))}
            </div>

            {/* Recent Matches */}
            <div className="recent-matches">
                <h2>Recent Matches</h2>

                {recentMatches.length === 0 ? (
                    <p>No matches available yet.</p>
                ) : (
                    <div className="team-list">
                        {recentMatches.map((match) => (
                            <div className="team-card" key={match._id}>
                                <h3>
                                    {match.team1?.teamName || "Team 1"}
                                    {" vs "}
                                    {match.team2?.teamName || "Team 2"}
                                </h3>

                                <p>
                                    Score: {match.team1Score} - {match.team2Score}
                                </p>

                                <p>
                                    Tournament:{" "}
                                    {match.tournament?.tournamentName || "N/A"}
                                </p>

                                <p>Status: {match.status}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
