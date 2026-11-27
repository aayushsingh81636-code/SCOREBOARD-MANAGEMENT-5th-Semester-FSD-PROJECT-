
import { useEffect, useState } from "react";
import { authFetch } from "./api";

const API_URL = "http://localhost:5000/api/teams";

function Teams() {
    const [teams, setTeams] = useState([]);
    const [teamName, setTeamName] = useState("");
    const [teamLogo, setTeamLogo] = useState("");
    const [message, setMessage] = useState("");

    // Fetch all teams
    const fetchTeams = async () => {
        try {
            const response = await authFetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch teams");
            }

            const data = await response.json();
            setTeams(data);

        }  catch {
    setMessage("Unable to load teams. Check your backend server.");
}
    };

    // Load teams when component mounts
    useEffect(() => {
        let ignore = false;

        const loadTeams = async () => {
            try {
                const response = await authFetch(API_URL);

                if (!response.ok) {
                    throw new Error("Failed to fetch teams");
                }

                const data = await response.json();

                if (!ignore) {
                    setTeams(data);
                }

            } catch {
                if (!ignore) {
                    setMessage("Unable to load teams. Check your backend server.");
                }
            }
        };

        loadTeams();

        return () => {
            ignore = true;
        };
    }, []);

    // Add a new team
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await authFetch(`${API_URL}/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ teamName, teamLogo })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add team");
            }

            setMessage("Team added successfully!");
            setTeamName("");
            setTeamLogo("");

            fetchTeams();

        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="page-section">
            <h1>Team Management</h1>

            <form onSubmit={handleSubmit} className="team-form">
                <input
                    type="text"
                    placeholder="Enter Team Name"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Team Logo URL (Optional)"
                    value={teamLogo}
                    onChange={(e) => setTeamLogo(e.target.value)}
                />

                <button type="submit">Add Team</button>
            </form>

            {message && <p className="team-message">{message}</p>}

            <h2>Registered Teams</h2>

            <div className="team-list">
                {teams.length === 0 ? (
                    <p>No teams registered yet.</p>
                ) : (
                    teams.map((team) => (
                        <div className="team-card" key={team._id}>
                            <h3>{team.teamName}</h3>
                            <p>Matches Played: {team.matchesPlayed}</p>
                            <p>Wins: {team.wins}</p>
                            <p>Losses: {team.losses}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Teams;
