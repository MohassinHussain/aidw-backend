const WalkerEarnings = require("../Schema/WalkerEarnings");


const deductCommission = async (req, res) => {
  try {
    const { walkerEmail, walkId, commissionAmount } = req.body;

    if (!walkerEmail || !walkId || !commissionAmount) {
      return res.status(400).json({ error: "Missing fields" });
    }

    let earnings = await WalkerEarnings.findOne({ walkerEmail });
    if (!earnings) {
      return res.status(404).json({ error: "Earnings not found" });
    }

    // deduct from netAmount
    earnings.netAmount -= commissionAmount;
    if (earnings.netAmount < 0) earnings.netAmount = 0;

    // mark commission paid in specific wanderer entry (if linked by walkId)
    let found = false;
    earnings.wanderers.forEach((w) => {
      if (w.walkId.toString() === walkId) {
        w.commissionPaid = commissionAmount;
        found = true;
      }
    });

    // track total commission paid
    earnings.totalCommissionPaid += commissionAmount;

    await earnings.save();

    res.json({ success: true, earnings });
  } catch (err) {
    console.error("Deduct commission error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

const addWalkerEarnings = async (req, res) => {
  try {
    const { walkerEmail, walkId, walkerName, wandererName, wandererEmail, amount } = req.body;

    if (!walkerEmail || !walkerName || !wandererName || !wandererEmail || !amount) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // find walker earnings record
    let earnings = await WalkerEarnings.findOne({ walkerEmail });

    if (!earnings) {
      // create if not exists
      earnings = new WalkerEarnings({
        walkerEmail,
        walkerName,
        wanderers: [],
        netAmount: 0
      });
    }

    // push wanderer payment
    earnings.wanderers.push({
      wandererName,
      wandererEmail,
      walkId,
      amount
    });

    // update netAmount
    earnings.netAmount += amount;

    await earnings.save();

    res.json({ success: true, earnings });
  } catch (err) {
    console.error("Add earning error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getAllEarningsOfCurrentWalker = async (req, res) => {
  try {
    const { email } = req.params;

    const earnings = await WalkerEarnings.findOne({ walkerEmail: email });

    if (!earnings) {
      return res.json({ walkerEmail: email, wanderers: [], netAmount: 0 });
    }

    res.json(earnings);
  } catch (err) {
    console.error("Fetch earnings error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}


module.exports = {
    addWalkerEarnings,
    getAllEarningsOfCurrentWalker,
    deductCommission
};