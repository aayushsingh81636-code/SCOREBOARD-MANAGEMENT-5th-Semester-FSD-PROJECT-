
import { useEffect, useState } from "react";
import { authFetch } from "./api";

const API_URL = "http://localhost:5000/api/tournaments";

function Tournaments() {
    const [tournaments, setTournaments] = useState([]);

    const [tournamentName, setTournamentName] = useState("");
    const [location, setLocation] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [message, setMessage] = useState("");

    // Fetch all tournaments
    useEffect(() => {
        let ignore = false;

        const loadTournaments = async () => {
            try {
                const response = await authFetch(API_URL);

                if (!response.ok) {
                    throw new Error("Unable to fetch tournaments");
                }

                const data = await response.json();

                if (!ignore) {
                    setTournaments(data);
                }

            } catch (error) {
                if (!ignore) {
                    setMessage(error.message);
                }
            }
        };

        loadTournaments();

        return () => {
            ignore = true;
        };
    }, []);

    // Add a new tournament
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await authFetch(`${API_URL}/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tournamentName,
                    location,
                    startDate,
                    endDate
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add tournament");
            }

            setMessage("Tournament added successfully!");

            setTournamentName("");
            setLocation("");
            setStartDate("");
            setEndDate("");

            // Refresh tournament list
            const updatedResponse = await authFetch(API_URL);

            if (!updatedResponse.ok) {
                throw new Error("Unable to refresh tournaments");
            }

            const updatedData = await updatedResponse.json();
            setTournaments(updatedData);

        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="page-section">

            <h1>Tournament Management</h1>
            <p>Create and manage your tournaments here.</p>

            <form className="team-form" onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Tournament Name"
                    value={tournamentName}
                    onChange={(e) => setTournamentName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                />

                <button type="submit">
                    Create Tournament
                </button>

            </form>

            {message && (
                <p className="team-message">{message}</p>
            )}

            <h2>Registered Tournaments</h2>

            <div className="team-list">

                {tournaments.length === 0 ? (
                    <p>No tournaments created yet.</p>
                ) : (
                    tournaments.map((tournament) => (
                        <div className="team-card" key={tournament._id}>

                            <h3>{tournament.tournamentName}</h3>

                            <p>Location: {tournament.location}</p>

                            <p>
                                Start Date:{" "}
                                {new Date(tournament.startDate).toLocaleDateString()}
                            </p>

                            <p>
                                End Date:{" "}
                                {new Date(tournament.endDate).toLocaleDateString()}
                            </p>

                            <p>Status: {tournament.status}</p>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default Tournaments;
