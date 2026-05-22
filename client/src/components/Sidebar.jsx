import {
  Trophy,
  Shield,
  Users,
  Swords,
  Activity,
  BarChart3
} from "lucide-react";

const items = [
  { icon: Trophy, name: "Leaderboard" },
  { icon: Users, name: "Clans" },
  { icon: Swords, name: "Scrims" },
  { icon: Shield, name: "Tournaments" },
  { icon: Activity, name: "Live Matches" },
  { icon: BarChart3, name: "Meta Hub" }
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-purple-900/40 bg-black/40 backdrop-blur-xl p-6">
      <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-10">
        MLBB MONGOLIA
      </h1>

      <div className="space-y-4">
        {items.map((item) => (
          <button
            key={item.name}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-purple-500/20 border border-white/5 hover:border-purple-500 transition-all"
          >
            <item.icon className="text-cyan-400" />
            <span>{item.name}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}