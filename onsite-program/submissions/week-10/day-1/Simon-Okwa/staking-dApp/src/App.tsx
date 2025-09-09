import { useAccount } from "wagmi";
import Layout from "./components/Layout/index";
import StakeForm from "./components/StakeForm/index";
import WithdrawForm from "./components/WithdrawForm/index";
import StatsDisplay from "./components/StatsDisplay/index";
import UserInfo from "./components/UserInfo/index";
import { shortenAddress } from "./lib/utils";
import { useProtocolStats } from "./hooks/useProtocolStats";
import { useUserStakingData } from "./hooks/useUserStakingData";
import { useStakingActions } from "./hooks/useStakingActions";

function App() {
  const { address, isConnected } = useAccount();

  const { totalStaked, rewardRate, apr } = useProtocolStats();
  const { stakes, pendingRewards, unlockTime } = useUserStakingData(
    address as `0x${string}`
  );

  const { stake, withdraw, claimRewards, emergencyWithdraw } =
    useStakingActions();

  return (
    <Layout>
      <div className="flex flex-col gap-6 p-6">
        {/* Wallet connection status */}
        {!isConnected ? (
          <p className="text-sm">Please connect your wallet (top-right)</p>
        ) : (
          <span className="text-sm">
            Connected: {shortenAddress(address as string, 4)}
          </span>
        )}

        {/* Stats */}
        <StatsDisplay
          stats={{
            totalStaked: totalStaked.data?.toString() ?? "0",
            apr: apr.data?.toString() ?? "0",
            rewardRate: rewardRate.data?.toString() ?? "0",
          }}
        />

        {/* User Info */}
        <UserInfo
          user={{
            stakedAmount: stakes.data?.toString() ?? "0",
            pendingRewards: pendingRewards.data?.toString() ?? "0",
            unlockTime: unlockTime.data?.toString() ?? "0",
          }}
        />

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stake */}
          <StakeForm
            onStake={(amount: string) => {
              try {
                const parsed = BigInt(amount);
                stake.write?.(parsed);
              } catch {
                alert("Invalid stake amount");
              }
            }}
          />

          {/* Withdraw */}
          <WithdrawForm
            onWithdraw={(amount: string) => {
              try {
                const parsed = BigInt(amount);
                withdraw.write?.(parsed);
              } catch {
                alert("Invalid withdraw amount");
              }
            }}
          />
        </div>

        {/* Extra Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => claimRewards.write?.()}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            Claim Rewards
          </button>

          <button
            onClick={() => emergencyWithdraw.write?.()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            Emergency Withdraw
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default App;
