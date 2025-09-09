import { useReadContract } from "wagmi";
import { STAKING_CONTRACT_ADDRESS, STAKING_CONTRACT_ABI } from "../config/ABI";

export function useProtocolStats() {
  const totalStaked = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_CONTRACT_ABI,
    functionName: "totalStaked",
  });

  const rewardRate = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_CONTRACT_ABI,
    functionName: "currentRewardRate",
  });

  // For demo purposes, calculate a mock APR based on reward rate
  const apr = {
    data: rewardRate.data ? (Number(rewardRate.data) * 525600 / 10000) : 0,
    isLoading: rewardRate.isLoading,
    error: rewardRate.error,
  };

  return {
    totalStaked,
    rewardRate,
    apr,
    // 👇 expose refetch
    refetch: () => {
      totalStaked.refetch?.();
      rewardRate.refetch?.();
    }
  };
}
