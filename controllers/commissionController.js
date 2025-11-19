const Commission = require("../Schema/Commission");

// Create a commission record (after walk payment succeeds)
const createCommission = async (req, res) => {
  try {
    const { walkId, walkerEmail, walkerName, wandererName, duration, totalAmount } = req.body;
    const commissionAmount = totalAmount * 0.25;

    let commission = await Commission.findOne({ walkId });
    if (!commission) {
      commission = new Commission({
        walkId,
        walkerEmail,
        walkerName,
        wandererName,
        duration,
        totalAmount,
        commissionAmount,
        paidCommission: false,
      });
      await commission.save();
    }

    res.json({ success: true, commission });
  } catch (err) {
    console.error("Create commission error:", err);
    res.status(500).json({ success: false, error: "Failed to create commission" });
  }
};

// Mark commission as paid (frontend Razorpay handles payment + verification)
const markCommissionPaid = async (req, res) => {
  try {
    const { walkId } = req.params;
    const { paymentId } = req.body;

    const commission = await Commission.findOneAndUpdate(
      { walkId },
      { paidCommission: true, paymentId },
      { new: true }
    );

    if (!commission) {
      return res.status(404).json({ success: false, error: "Commission not found" });
    }

    res.json({ success: true, commission });
  } catch (err) {
    console.error("Mark commission paid error:", err);
    res.status(500).json({ success: false, error: "Failed to update commission" });
  }
};

// Get commission by walkId
const getCommissionByWalkId = async (req, res) => {
  try {
    const { walkId } = req.params;
    const commission = await Commission.findOne({ walkId });
    if (!commission) {
      return res.status(404).json({ success: false, error: "Commission not found" });
    }
    res.json({ success: true, commission });
  } catch (err) {
    console.error("Get commission error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch commission" });
  }
};

// Get all commissions for a walker
const getCommissionsOfWalker = async (req, res) => {
  try {
    const { email } = req.params;
    const commissions = await Commission.find({ walkerEmail: email }).sort({ createdAt: -1 });

    // Normalize paidCommission to boolean
    const normalizedCommissions = commissions.map(c => ({
      walkId: c.walkId,
      walkerEmail: c.walkerEmail,
      walkerName: c.walkerName,
      wandererName: c.wandererName,
      duration: c.duration,
      totalAmount: c.totalAmount,
      paidCommission: !!c.paidCommission, // ensures true/false
      createdAt: c.createdAt,
    }));

    res.json({ success: true, commissions: normalizedCommissions });
  } catch (err) {
    console.error("Fetch walker commissions error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch commissions" });
  }
};


const getSumOfCommission = async (req, res) => {
  try {
    const { email } = req.params;

    // Find all transactions where this user is involved (as wanderer)
    const commissions = await Commission.find({
      wandererEmail: email,
    });

    const totalCommission = commissions.reduce((sum, c) => {
      return sum + (c.commissionAmount || 0);
    }, 0);

    res.json({
      success: true,
      totalCommission,
      count: commissions.length,
    });
  } catch (err) {
    console.error("Commission sum fetch error:", err);
    res.status(500).json({ success: false, error: "Failed to fetch commission sum" });
  }
};


module.exports =  {
  createCommission,
  markCommissionPaid,
  getCommissionByWalkId,
  getCommissionsOfWalker,
  getSumOfCommission
};
