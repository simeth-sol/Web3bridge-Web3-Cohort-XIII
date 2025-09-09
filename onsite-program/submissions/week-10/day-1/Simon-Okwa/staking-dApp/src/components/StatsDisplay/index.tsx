export default function StatsDisplay({ stats }: { stats: { totalStaked?: string; apr?: string; rewardRate?: string } }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="font-semibold mb-2">Protocol Stats</h2>
      <p>Total Staked: {stats.totalStaked ?? "0"}</p>
      <p>APR: {stats.apr ?? "0"}%</p>
      <p>Reward Rate: {stats.rewardRate ?? "0"}</p>
    </div>
  );
}
