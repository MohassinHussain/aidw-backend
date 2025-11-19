// const mongoose = require("mongoose");

// const LocationSchema = new mongoose.Schema({
//   coordinates: { type: [Number], default: [] }, // [lat, lng]
//   address: { type: String, default: "" },
// });

// const WalkTransactionSchema = new mongoose.Schema({
//   walkId: { type: String, required: true },
//   wandererEmail: { type: String, required: true },
//   walkerEmail: { type: String, required: true },
//   wandererUsername: { type: String },
//   walkerUsername: { type: String },

//   startLocation: { type: LocationSchema },
//   endLocation: { type: LocationSchema },

//   duration: { type: Number }, // seconds
//   amount: { type: Number, required: true }, // in INR
//   currency: { type: String, default: "INR" },

//   razorpayOrderId: { type: String },
//   razorpayPaymentId: { type: String },
//   razorpaySignature: { type: String },

//   status: {
//     type: String,
//     enum: ["Pending", "Completed", "Failed"],
//     default: "Pending",
//   },

//   createdAt: { type: Date, default: Date.now },
// });

// module.exports = mongoose.model("WalkTransaction", WalkTransactionSchema);


const mongoose = require("mongoose");

const WalkTransactionSchema = new mongoose.Schema({
  walkId: { type: String, required: true }, 
  
  wandererEmail: { type: String, required: true }, // starter
  walkerEmail: { type: String, required: true },   // receiver
  wandererName: { type: String}, // starter
  walkerName: { type: String },   // receiver

  duration: { type: Number }, // in seconds or minutes
  amount: { type: Number, required: true }, // INR
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },
  status: {
    type: String,
    enum: ["Pending", "Completed", "Failed"],
    default: "Pending",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("WalkTransaction", WalkTransactionSchema);
