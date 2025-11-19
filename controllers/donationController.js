// controllers/donationController.js
const DonationPreference = require("../Schema/DonationSchema");

// Save or update donation preference
const saveDonationPreference = async (req, res) => {
  try {
    const { userEmail, selectedNoOfWalks, walksCorrespondingPoints, charitySelected, distanceUserWalked } = req.body;

    const pref = await DonationPreference.findOneAndUpdate(
      { userEmail },
      {
        selectedNoOfWalks,
        walksCorrespondingPoints,
        charitySelected,
        distanceUserWalked,
        updatedAt: new Date()
      },
      { new: true, upsert: true }
    );

    res.json({ success: true, data: pref });
  } catch (err) {
    console.error("Donation preference error:", err);
    res.status(500).json({ success: false, error: "Failed to save donation preference" });
  }
};

// Get donation preference
const getDonationPreference = async (req, res) => {
  try {
    const { email } = req.params;
    const pref = await DonationPreference.findOne({ userEmail: email });
    res.json({ success: true, data: pref });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to fetch donation preference" });
  }
};


module.exports = { saveDonationPreference, getDonationPreference };