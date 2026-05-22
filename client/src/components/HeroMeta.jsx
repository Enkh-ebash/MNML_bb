const heroes = [
  { name: "Ling", wr: 55 },
  { name: "Fanny", wr: 53 },
  { name: "Julian", wr: 58 }
];

export default function HeroMeta() {
  return (
    <div className="glass">
      <h2 className="title mb-6">Meta Heroes</h2>

      <div className="space-y-4">
        {heroes.map((hero) => (
          <div key={hero.name}>
            <div className="flex justify-between mb-2">
              <span>{hero.name}</span>
              <span>{hero.wr}%</span>
            </div>

            <div className="h-3 rounded-full bg-black/40 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                style={{ width: `${hero.wr}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}