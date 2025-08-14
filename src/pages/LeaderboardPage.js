import React, { useEffect, useState } from "react";

const LeaderboardPage = () => {
  const [entries, setEntries] = useState([]);

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch(
        "https://languagekonnect-backend.onrender.com/api/contest/leaderboard"
      );
      const data = await res.json();
      setEntries(data);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
    }
  };

  useEffect(() => {
    fetchLeaderboard();

    // Auto-refresh every 5 minutes (300000 ms)
    const interval = setInterval(fetchLeaderboard, 300000);
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Rank</th>
            <th className="border p-2">User</th>
            <th className="border p-2">Votes</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, idx) => (
            <tr key={entry._id} className="text-center">
              <td className="border p-2">{idx + 1}</td>
              <td className="border p-2">{entry.username}</td>
              <td className="border p-2">{entry.votes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaderboardPage;
