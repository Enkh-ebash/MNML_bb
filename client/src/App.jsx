import Sidebar from "./components/Sidebar";
import Leaderboard from "./components/Leaderboard";
import MatchFeed from "./components/MatchFeed";
import HeroMeta from "./components/HeroMeta";
import QueueCard from "./components/QueueCard";
import Podium from "./components/Podium";

export default function App() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white flex">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Podium />
            <Leaderboard />
          </div>

          <div className="space-y-6">
            <QueueCard />
            <HeroMeta />
            <MatchFeed />
          </div>
        </div>
      </main>
    </div>
  );
}