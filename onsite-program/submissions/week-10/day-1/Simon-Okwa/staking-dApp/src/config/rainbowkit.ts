import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Staking dApp',
  projectId: 'cd3f68fbd507ae330ba29232540fa0df',
  chains: [sepolia],
  ssr: false,
});
