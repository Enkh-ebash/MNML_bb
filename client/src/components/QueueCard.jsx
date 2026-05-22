export default function QueueCard() {
  return (
    <div className="glass">
      <h2 className="title mb-4">Ranked Queue</h2>

      <div className="space-y-4">
        <button className="queue-btn cyan">
          Solo Queue
        </button>

        <button className="queue-btn purple">
          Team Queue
        </button>

        <button className="queue-btn pink">
          Scrim Queue
        </button>
      </div>
    </div>
  );
}