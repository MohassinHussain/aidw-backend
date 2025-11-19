const WalkTransaction = require("../Schema/WalkTransactions");


const createTransacedOfWalkId = async (req, res) => {
  try {
    const { walkId } = req.params;

    const txn = new WalkTransaction({
      walkId,
      ...req.body,
    });

    await txn.save();
    res.json({ success: true, transaction: txn });
  } catch (err) {
    console.error("Txn save error:", err);
    res.status(500).json({ success: false, error: "Failed to save transaction" });
  }
};

const getAllTransactionsOfCurrentUser = async (req, res) => {
  try {
    const { email } = req.params;
    const txns = await WalkTransaction.find({
      $or: [{ wandererEmail: email }, { walkerEmail: email }],
    }).sort({ createdAt: -1 });

    res.json({ success: true, transactions: txns });
  } catch (err) {
    console.error("Txn fetch error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch transactions" });
  }
}

const getTransactionsOfWalkId = async (req, res) => {
  try {
    const { walkId } = req.params;

    const txns = await WalkTransaction.find({ walkId });

    if (!txns || txns.length === 0) {
      return res.status(404).json({ success: false, error: "No transactions found for this walk" });
    }

    res.json({ success: true, transactions: txns });
  } catch (err) {
    console.error("Txn fetch error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch transactions" });
  }
}

module.exports = {
    createTransacedOfWalkId,
    getAllTransactionsOfCurrentUser,
    getTransactionsOfWalkId
};