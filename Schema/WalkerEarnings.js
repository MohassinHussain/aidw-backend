// const mongoose = require('mongoose');


// const WandererPaymentSchema = new mongoose.Schema({
//   wandererName: { type: String, required: true },
//   wandererEmail: { type: String, required: true },
//   date: { type: Date, default: Date.now },
//   amount: { type: Number, required: true }
// });

// const WalkerEarningsSchema = new mongoose.Schema({
//   walkerEmail: { type: String, required: true, unique: true },
//   walkerName: { type: String, required: true },
//   wanderers: [WandererPaymentSchema],
//   netAmount: { type: Number, default: 0 }
// }, { timestamps: true });



// module.exports = mongoose.model('WalkerEarnings', WalkerEarningsSchema);


const mongoose = require("mongoose");

const WalkerEarningsSchema = new mongoose.Schema({
  walkerEmail: { type: String, required: true },
  walkerName: { type: String, required: true },
  
  wanderers: [
    {
      wandererName: String,
      wandererEmail: String,
      walkId: { type: String, unique: true, required: true },
      amount: Number,
      commissionPaid: { type: Number, default: 0 }, // new field
      date: { type: Date, default: Date.now }
    }
  ],
  netAmount: { type: Number, default: 0 },
  totalCommissionPaid: { type: Number, default: 0 } // new field
});

module.exports = mongoose.model("WalkerEarnings", WalkerEarningsSchema);
