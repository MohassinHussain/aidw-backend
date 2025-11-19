const mongoose = require("mongoose");

const DonationPreferenceSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },  // current user
  selectedNoOfWalks: { type: Number, default: 0 }, // e.g. 5 walks
  walksCorrespondingPoints: { type: Number, default: 0 }, // e.g. 1 walk = 100 points
  charitySelected: { type: String, required: true }, // name of charity
  distanceUserWalked: { type: Number, default: 0 }, // optional, in KM
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("DonationPreference", DonationPreferenceSchema);
