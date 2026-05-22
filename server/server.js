const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const players = Array.from({ length: 100 }).map((_, i) => ({
  id: i,
  username: `Player_${i + 1}`,
  clan: "WOLF",
  mmr: 2500 - i * 10,
  winrate: 60 - i / 2,
  avatar: "https://via.placeholder.com/60"
}));

app.get("/api/leaderboard", (req, res) => {
  res.json(players);
});

app.listen(5000, () => {
  console.log("Server running");
});