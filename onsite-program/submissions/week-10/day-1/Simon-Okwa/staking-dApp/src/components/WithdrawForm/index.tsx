import { useState } from "react";

export default function WithdrawForm({ onWithdraw }: { onWithdraw: (amount: string) => void }) {
  const [amount, setAmount] = useState("");

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="font-semibold mb-2">Withdraw Tokens</h2>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <button
        onClick={() => onWithdraw(amount)}
        className="w-full px-4 py-2 bg-yellow-600 text-white rounded-lg"
      >
        Withdraw
      </button>
    </div>
  );
}
