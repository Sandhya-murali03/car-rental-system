import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Wallet = () => {

const { user } = useContext(AuthContext);

const [balance, setBalance] = useState(0);
const [amount, setAmount] = useState("");
const [transactions, setTransactions] = useState([]);
const [loading, setLoading] = useState(false);

// FIXED PORT
const API = "http://localhost:5002";

// ================= CONFIG =================

const config = {
headers: {
"Content-Type": "application/json",
Authorization: `Bearer ${user?.token}`
}
};

// ================= GET WALLET =================

const getWallet = async () => {

try {

setLoading(true);

const { data } = await axios.get(
`${API}/api/wallet`,
config
);

setBalance(data.balance);

const transactionData = await axios.get(
`${API}/api/wallet/transactions`,
config
);

setTransactions(transactionData.data);

setLoading(false);

} catch (error) {

console.log("Wallet Error:", error.response);
setLoading(false);

}

};

// ================= LOAD =================

useEffect(() => {

if (user?.token) {
getWallet();
}

}, [user]);

// ================= ADD FUNDS =================

const addFunds = async () => {

if (!amount || amount <= 0) {
alert("Enter valid amount");
return;
}

try {

setLoading(true);

const { data } = await axios.post(
`${API}/api/wallet`,
{
amount: Number(amount)
},
config
);

setBalance(data.balance);
setAmount("");
getWallet();

setLoading(false);

} catch (error) {

console.log("Add Funds Error:", error.response);

alert(
error?.response?.data?.message ||
"Error adding funds"
);

setLoading(false);

}

};

// ================= UI =================

return (

<div className="p-6 bg-white rounded-lg shadow-md">

<h2 className="text-2xl font-bold mb-4">
💰 Wallet Balance : ₹ {balance}
</h2>

<div className="flex gap-2 mb-5">

<input
type="number"
placeholder="Enter Amount"
value={amount}
onChange={(e) => setAmount(e.target.value)}
className="border p-2 rounded w-40"
/>

<button
onClick={addFunds}
className="bg-blue-500 text-white px-4 py-2 rounded"
>
{loading ? "Processing..." : "Add Funds"}
</button>

</div>

<h3 className="text-xl font-semibold mb-3">
Transactions
</h3>

{transactions.length === 0 ? (

<p>No transactions yet</p>

) : (

transactions.map((t) => (

<div
key={t._id}
className="border p-3 mb-2 rounded"
>

<div>
₹ {t.amount}
</div>

<div>
{t.type}
</div>

<div className="text-sm text-gray-500">
{new Date(t.createdAt).toLocaleString()}
</div>

</div>

))

)}

</div>

);

};

export default Wallet;