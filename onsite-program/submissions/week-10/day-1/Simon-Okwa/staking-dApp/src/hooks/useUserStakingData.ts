import { useReadContract } from "wagmi";
import { STAKING_CONTRACT_ADDRESS, STAKING_CONTRACT_ABI } from "../config/ABI";

export function useUserStakingData(userAddress: `0x${string}` | undefined) {
  const userInfo = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_CONTRACT_ABI,
    functionName: "userInfo",
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: !!userAddress },
  });

  const pendingRewards = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_CONTRACT_ABI,
    functionName: "getPendingRewards",
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: !!userAddress },
  });

  const unlockTime = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_CONTRACT_ABI,
    functionName: "getTimeUntilUnlock",
    args: userAddress ? [userAddress] : undefined,
    query: { enabled: !!userAddress },
  });

  const stakes = {
    data: userInfo.data ? userInfo.data[0] : undefined,
    isLoading: userInfo.isLoading,
    error: userInfo.error,
  };

  return {
    stakes,
    pendingRewards,
    unlockTime,
    // 👇 expose refetch
    refetch: () => {
      userInfo.refetch?.();
      pendingRewards.refetch?.();
      unlockTime.refetch?.();
    }
  };
}
