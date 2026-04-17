const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");


// ================= GET WALLET =================

const getWalletBalance = async (req, res) => {

try {

let wallet = await Wallet.findOne({ user: req.user._id });

if (!wallet) {

wallet = await Wallet.create({
user: req.user._id,
balance: 0
});

}

res.json(wallet);

} catch (error) {

console.log(error);

res.status(500).json({
message: "Error fetching wallet"
});

}

};


// ================= ADD FUNDS =================

const addFunds = async (req, res) => {

try {

const { amount } = req.body;

if (!amount || amount <= 0) {
return res.status(400).json({
message: "Invalid amount"
});
}

let wallet = await Wallet.findOne({ user: req.user._id });

if (!wallet) {

wallet = await Wallet.create({
user: req.user._id,
balance: 0
});

}

wallet.balance += Number(amount);

await wallet.save();

// ✅ FIXED TRANSACTION MODEL

await Transaction.create({

walletId: wallet._id,
amount: Number(amount),
type: "CREDIT",
description: "Funds Added"

});

res.json(wallet);

} catch (error) {

console.log("Add Funds Error:", error);

res.status(500).json({
message: "Error adding funds"
});

}

};


// ================= GET TRANSACTIONS =================

const getTransactions = async (req, res) => {

try {

let wallet = await Wallet.findOne({ user: req.user._id });

if (!wallet) {
return res.json([]);
}

const transactions = await Transaction.find({
walletId: wallet._id
}).sort({ createdAt: -1 });

res.json(transactions);

} catch (error) {

console.log(error);

res.status(500).json({
message: "Error fetching transactions"
});

}

};


module.exports = {
getWalletBalance,
addFunds,
getTransactions
};