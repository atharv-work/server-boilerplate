const express = require("express");
const transactions = require("../models/Transactions");
const router = express.Router();
const authMiddleware = require("../authorizationMiddleware");

router.get("/", authMiddleware, async (req, res) => {
  const userEmail = req.user.user_email; // extracted from JWT
  try {
    const transaction = await transactions.find({ user_email: userEmail });
    res.send(transaction);
  } catch (err) {
    res
      .status(500)
      .send({ message: "Error fetching transactions", error: err });
  }
});

module.exports = router;
