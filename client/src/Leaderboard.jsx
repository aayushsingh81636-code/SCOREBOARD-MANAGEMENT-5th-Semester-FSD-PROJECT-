
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

function Leaderboard() {
    const [teams, setTeams] = useState([]);
    const [message, setMessage] = useState("Loading leaderboard...");

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const response = await fetch(`${API_URL}/leaderboard`);

                if (!response.ok) {
                    throw new Error("Unable to fetch leaderboard");
                }

                const data = await response.json();

                setTeams(data);
                setMessage("");
            } catch (error) {
                setMessage(error.message);
            }
        };

        fetchLeaderboard();
    }, []);

    return (
        <div className="page-section">
            <h1>Leaderboard</h1>
            <p>Team rankings based on completed matches.</p>

            {message && <p>{message}</p>}

            {!message && teams.length === 0 && (
                <p>No completed matches available yet.</p>
            )}

            {teams.length > 0 && (
                <div className="team-list">
                    <table>
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Team</th>
                                <th>Played</th>
                                <th>Wins</th>
                                <th>Losses</th>
                                <th>Draws</th>
                                <th>Points</th>
                            </tr>
                        </thead>

                        <tbody>
                            {teams.map((team, index) => (
                                <tr key={team.teamName}>
                                    <td>{index + 1}</td>
                                    <td>{team.teamName}</td>
                                    <td>{team.matchesPlayed}</td>
                                    <td>{team.wins}</td>
                                    <td>{team.losses}</td>
                                    <td>{team.draws}</td>
                                    <td><strong>{team.points}</strong></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Leaderboard;
