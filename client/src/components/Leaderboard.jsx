import { useEffect, useState } from "react";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/leaderboard")
      .then((r) => r.json())
      .then(setPlayers);
  }, []);

  return (
    <div className="glass">
      <div className="flex items-center justify-between mb-6">
        <h2 className="title">Global Leaderboard</h2>

        <input
          placeholder="Search player..."
          className="bg-black/30 border border-purple-500/20 rounded-xl px-4 py-2 outline-none"
        />
      </div>

      <div className="space-y-3">
        {players.map((player, i) => (
          <div
            key={player.id}
            className="leaderboard-row animate-glow"
          >
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-cyan-400 w-10">
                #{i + 1}
              </div>

              <img
                src={player.avatar}
                className="w-14 h-14 rounded-full border-2 border-purple-500"
              />

              <div>
                <div className="font-bold">{player.username}</div>
                <div className="text-sm text-gray-400">
                  {player.clan}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-purple-400 font-bold">
                {player.mmr} MMR
              </div>

              <div className="text-sm text-gray-400">
                {player.winrate}% WR
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}