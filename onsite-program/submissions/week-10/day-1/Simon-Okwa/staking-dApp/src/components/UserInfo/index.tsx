export default function UserInfo({ user }: { user: { stakedAmount?: string; pendingRewards?: string; unlockTime?: string } }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="font-semibold mb-2">My Info</h2>
      <p>Staked: {user.stakedAmount ?? "0"}</p>
      <p>Pending Rewards: {user.pendingRewards ?? "0"}</p>
      <p>Unlock Time: {user.unlockTime ?? "-"}</p>
    </div>
  );
}
