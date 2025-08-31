import { useState } from "react";

export default function App() {
  const [balance, setBalance] = useState<number | null>(null);
  const [amount, setAmount] = useState("");
  const [receiver, setReceiver] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Check balance
  const fetchBalance = async () => {
    if (!sender) {
      setError("Enter your card UID to check balance");
      return;
    }

    try {
      const res = await fetch(`http://192.168.0.140:3000/balance/${sender}`);
      if (!res.ok) throw new Error("Card not found");

      const data = await res.json();
      setBalance(data.balance);
      setError("");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error fetching balance");
      setBalance(null);
    }
  };

  // Transfer money
  const transfer = async () => {
    if (!sender || !receiver || !amount) {
      setMessage("All fields are required for transfer");
      return;
    }

    try {
      const res = await fetch("http://192.168.0.140:3000/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from_card: sender,
          to_card: receiver,
          amount: Number(amount),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || "Transfer done ✅");
        fetchBalance();
      } else {
        setMessage(data.error || "Transfer failed ❌");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error making transfer ❌");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6 mx-4">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-gray-800">
          💳 My Wallet
        </h1>
  
        {/* Check Balance */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-700">Check Balance</h2>
          <input
            type="text"
            placeholder="Enter Your Card UID"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            onClick={fetchBalance}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition"
          >
            Check Balance
          </button>
          {balance !== null && (
            <p className="text-green-600 font-semibold text-center">
              Balance: ₦{balance}
            </p>
          )}
          {error && <p className="text-red-500 text-center">{error}</p>}
        </div>
  
        {/* Transfer */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-700">Send Money</h2>
          <input
            type="text"
            placeholder="Receiver Card UID"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
          <button
            onClick={transfer}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition"
          >
            Transfer
          </button>
        </div>
  
        {/* Messages */}
        {message && (
          <div className="text-center font-medium text-sm p-2 rounded-lg bg-gray-100">
            {message}
          </div>
        )}
      </div>
    </div>
  );
  

}
