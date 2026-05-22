export default function MatchFeed() {
  const matches = [
    "Tundra defeated Nomad",
    "Clan WOLF won scrim",
    "Khan reached MYTHIC"
  ];

  return (
    <div className="glass">
      <h2 className="title mb-6">Live Feed</h2>

      <div className="space-y-4">
        {matches.map((m, i) => (
          <div
            key={i}
            className="p-4 rounded-xl bg-white/5 border border-white/5"
          >
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}