
import { useEffect, useState } from "react";
import { authFetch } from "./api";

const API_URL = "http://localhost:5000/api";

function Matches() {
    const [matches, setMatches] = useState([]);
    const [teams, setTeams] = useState([]);
    const [tournaments, setTournaments] = useState([]);

    const [tournament, setTournament] = useState("");
    const [team1, setTeam1] = useState("");
    const [team2, setTeam2] = useState("");
    const [matchDate, setMatchDate] = useState("");
    const [venue, setVenue] = useState("");

    const [message, setMessage] = useState("");

    // Fetch teams, tournaments and matches
    useEffect(() => {
        let ignore = false;

        const fetchData = async () => {
            try {
                const [teamRes, tournamentRes, matchRes] =
                    await Promise.all([
                        authFetch(`${API_URL}/teams`),
                        authFetch(`${API_URL}/tournaments`),
                        authFetch(`${API_URL}/matches`)
                    ]);

                if (!teamRes.ok || !tournamentRes.ok || !matchRes.ok) {
                    throw new Error("Unable to load match data");
                }

                const [teamData, tournamentData, matchData] =
                    await Promise.all([
                        teamRes.json(),
                        tournamentRes.json(),
                        matchRes.json()
                    ]);

                if (!ignore) {
                    setTeams(teamData);
                    setTournaments(tournamentData);
                    setMatches(matchData);
                }

            } catch (error) {
                if (!ignore) {
                    setMessage(error.message);
                }
            }
        };

        fetchData();

        return () => {
            ignore = true;
        };
    }, []);

    // Refresh match list
    const refreshMatches = async () => {
        const response = await authFetch(`${API_URL}/matches`);

        if (!response.ok) {
            throw new Error("Unable to refresh matches");
        }

        const data = await response.json();
        setMatches(data);
    };

    // Create a new match
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (team1 === team2) {
            setMessage("Please select two different teams.");
            return;
        }

        try {
            const response = await authFetch(`${API_URL}/matches/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tournament,
                    team1,
                    team2,
                    matchDate,
                    venue
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to create match");
            }

            setMessage("Match created successfully!");

            setTournament("");
            setTeam1("");
            setTeam2("");
            setMatchDate("");
            setVenue("");

            await refreshMatches();

        } catch (error) {
            setMessage(error.message);
        }
    };

    // Update match score
    const updateScore = async (match) => {
        const score1 = window.prompt(
            `Enter score for ${match.team1?.teamName}:`,
            match.team1Score
        );

        if (score1 === null) return;

        const score2 = window.prompt(
            `Enter score for ${match.team2?.teamName}:`,
            match.team2Score
        );

        if (score2 === null) return;

        const firstScore = Number(score1);
        const secondScore = Number(score2);

        if (
            score1.trim() === "" ||
            score2.trim() === "" ||
            !Number.isInteger(firstScore) ||
            !Number.isInteger(secondScore) ||
            firstScore < 0 ||
            secondScore < 0
        ) {
            setMessage("Please enter valid non-negative whole-number scores.");
            return;
        }

        try {
            const response = await authFetch(
                `${API_URL}/matches/update/${match._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        team1Score: firstScore,
                        team2Score: secondScore,
                        status: "Live"
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update score");
            }

            setMessage("Score updated successfully!");

            await refreshMatches();

        } catch (error) {
            setMessage(error.message);
        }
    };

    // Complete match
    const completeMatch = async (match) => {
        try {
            const response = await authFetch(
                `${API_URL}/matches/update/${match._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        team1Score: match.team1Score,
                        team2Score: match.team2Score,
                        status: "Completed"
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to complete match");
            }

            setMessage("Match completed successfully!");

            await refreshMatches();

        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="page-section">

            <h1>Match Management</h1>
            <p>Create matches and manage scores.</p>

            {/* Create Match Form */}
            <form className="team-form" onSubmit={handleSubmit}>

                <select
                    value={tournament}
                    onChange={(e) => setTournament(e.target.value)}
                    required
                >
                    <option value="">Select Tournament</option>

                    {tournaments.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.tournamentName}
                        </option>
                    ))}
                </select>

                <select
                    value={team1}
                    onChange={(e) => setTeam1(e.target.value)}
                    required
                >
                    <option value="">Select Team 1</option>

                    {teams.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.teamName}
                        </option>
                    ))}
                </select>

                <select
                    value={team2}
                    onChange={(e) => setTeam2(e.target.value)}
                    required
                >
                    <option value="">Select Team 2</option>

                    {teams.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.teamName}
                        </option>
                    ))}
                </select>

                <input
                    type="datetime-local"
                    value={matchDate}
                    onChange={(e) => setMatchDate(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Match Venue"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                />

                <button type="submit">
                    Create Match
                </button>

            </form>

            {message && (
                <p className="team-message">{message}</p>
            )}

            {/* Display Matches */}
            <h2>All Matches</h2>

            <div className="team-list">

                {matches.length === 0 ? (
                    <p>No matches created yet.</p>
                ) : (
                    matches.map((match) => (
                        <div className="team-card" key={match._id}>

                            <h3>
                                {match.team1?.teamName || "Team 1"}
                                {" vs "}
                                {match.team2?.teamName || "Team 2"}
                            </h3>

                            <p>
                                Tournament:{" "}
                                {match.tournament?.tournamentName || "Unknown"}
                            </p>

                            <h2>
                                {match.team1Score} - {match.team2Score}
                            </h2>

                            <p>
                                Date:{" "}
                                {new Date(match.matchDate).toLocaleString()}
                            </p>

                            <p>Venue: {match.venue || "Not specified"}</p>

                            <p>Status: {match.status}</p>

                            <button
                                onClick={() => updateScore(match)}
                                disabled={match.status === "Completed"}
                            >
                                Update Score
                            </button>

                            <button
                                onClick={() => completeMatch(match)}
                                disabled={match.status === "Completed"}
                            >
                                {match.status === "Completed"
                                    ? "Match Completed"
                                    : "Complete Match"}
                            </button>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default Matches;
