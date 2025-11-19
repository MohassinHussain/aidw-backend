const mongoose = require("mongoose");

const commissionSchema = new mongoose.Schema({
  walkId: { type: String, required: true, unique: true },
  walkerName: String,
  walkerEmail: String,     //   add
  wandererName: String,
  wandererEmail: String,   //   add
  duration: Number,
  totalAmount: Number,
  commissionAmount: Number,
  paidCommission: { type: Boolean, default: false },
  paymentId: String,
}, { timestamps: true });

module.exports = mongoose.model("Commission", commissionSchema);
