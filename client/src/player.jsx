
import { useEffect, useState } from "react";
import { authFetch } from "./api";

const API_URL = "http://localhost:5000/api";

function Players() {
    const [players, setPlayers] = useState([]);
    const [teams, setTeams] = useState([]);

    const [playerName, setPlayerName] = useState("");
    const [jerseyNumber, setJerseyNumber] = useState("");
    const [position, setPosition] = useState("");
    const [team, setTeam] = useState("");

    const [message, setMessage] = useState("");

    // Fetch players
    const fetchPlayers = async () => {
        try {
            const response = await authFetch(`${API_URL}/players`);

            if (!response.ok) {
                throw new Error("Failed to fetch players");
            }

            const data = await response.json();
            setPlayers(data);

        } catch {
            setMessage("Unable to load players.");
        }
    };

    // Fetch players and teams when component loads
    useEffect(() => {
        let ignore = false;

        const loadData = async () => {
            try {
                const [playersRes, teamsRes] = await Promise.all([
                    authFetch(`${API_URL}/players`),
                    authFetch(`${API_URL}/teams`)
                ]);

                if (!playersRes.ok || !teamsRes.ok) {
                    throw new Error("Failed to load data");
                }

                const playersData = await playersRes.json();
                const teamsData = await teamsRes.json();

                if (!ignore) {
                    setPlayers(playersData);
                    setTeams(teamsData);
                }

            } catch {
                if (!ignore) {
                    setMessage("Unable to load players or teams.");
                }
            }
        };

        loadData();

        return () => {
            ignore = true;
        };
    }, []);

    // Add a new player
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await authFetch(`${API_URL}/players/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    playerName,
                    jerseyNumber: Number(jerseyNumber),
                    position,
                    team
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add player");
            }

            setMessage("Player added successfully!");

            setPlayerName("");
            setJerseyNumber("");
            setPosition("");
            setTeam("");

            fetchPlayers();

        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="page-section">
            <h1>Player Management</h1>

            <form onSubmit={handleSubmit} className="team-form">

                <input
                    type="text"
                    placeholder="Enter Player Name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Enter Jersey Number"
                    value={jerseyNumber}
                    onChange={(e) => setJerseyNumber(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Player Position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    required
                />

                <select
                    value={team}
                    onChange={(e) => setTeam(e.target.value)}
                    required
                >
                    <option value="">Select Team</option>

                    {teams.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.teamName}
                        </option>
                    ))}
                </select>

                <button type="submit">Add Player</button>
            </form>

            {message && <p className="team-message">{message}</p>}

            <h2>Registered Players</h2>

            <div className="team-list">
                {players.length === 0 ? (
                    <p>No players registered yet.</p>
                ) : (
                    players.map((player) => (
                        <div className="team-card" key={player._id}>
                            <h3>{player.playerName}</h3>
                            <p>Jersey Number: {player.jerseyNumber}</p>
                            <p>Position: {player.position}</p>
                            <p>
                                Team: {player.team?.teamName || "N/A"}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Players;
