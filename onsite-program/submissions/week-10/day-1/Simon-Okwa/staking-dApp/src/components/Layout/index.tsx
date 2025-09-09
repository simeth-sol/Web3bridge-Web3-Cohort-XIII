import React from "react";
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="p-4 bg-blue-600 text-white flex justify-between items-center">
        <h1 className="text-xl font-bold">Staking dApp</h1>
        <ConnectButton />
      </header>
      <main className="max-w-5xl mx-auto p-6">{children}</main>
    </div>
  );
}
