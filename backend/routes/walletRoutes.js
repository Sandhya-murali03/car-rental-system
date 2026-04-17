const express = require("express");
const router = express.Router();

const {
  getWalletBalance,
  addFunds,
  getTransactions
} = require("../controllers/walletController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getWalletBalance);
router.post("/", protect, addFunds);
router.get("/transactions", protect, getTransactions);

module.exports = router;