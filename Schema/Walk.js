// const mongoose = require("mongoose");

// const walkSchema = new mongoose.Schema({
//   starterEmail: { type: String, required: true },
//   stoperEmail: { type: String, required: true },
//   receiverEmail: { type: String, required: true },
//   startTime: { type: Date },
//   stopTime: { type: Date },
//   date: { type: Date, default: Date.now },
//   startingLocation: {
//     coordinates: {
//       type: [Number], // [lat, long]
//       required: true,
//     },
//     address: { type: String },
//   },
//   endingLocation: {
//     coordinates: {
//       type: [Number], // [lat, long]
//     },
//     address: { type: String },
//   },
//   isActive: { type: Boolean, default: false }, // track ongoing walks
// });

// module.exports = mongoose.model("Walk", walkSchema);


// const mongoose = require("mongoose");

// const walkSchema = new mongoose.Schema({
//   starterEmail: { type: String, required: true },
//   stoperEmail: { type: String }, // may be same as starter
//   receiverEmail: { type: String, required: true },
//   startTime: { type: Date },
//   stopTime: { type: Date },
//   durationSelected: { type: Number, default: 20 }, // mins chosen from dropdown
//   actualDuration: { type: Number }, // computed (stopTime - startTime)
//   date: { type: Date, default: Date.now },

//   startingLocation: {
//     coordinates: {
//       type: [Number], // [lat, long]
//       required: true,
//     },
//     address: { type: String },
//   },

//   endingLocation: {
//     coordinates: {
//       type: [Number], // [lat, long]
//     },
//     address: { type: String },
//   },

//   isActive: { type: Boolean, default: false }, // track ongoing walks
// });

// module.exports = mongoose.model("Walk", walkSchema);


// const mongoose = require("mongoose");

// const walkSchema = new mongoose.Schema({
//   walkId: { type: String, unique: true, required: true }, // shared between 2 users
//   starterEmail: { type: String, required: true },
//   stoperEmail: { type: String },
//   receiverEmail: { type: String, required: true },
//   startTime: { type: Date },
//   stopTime: { type: Date },
//   durationSelected: { type: Number, default: 20 },
//   actualDuration: { type: Number },
//   date: { type: Date, default: Date.now },

//   startingLocation: {
//     coordinates: { type: [Number], required: true }, // [lat, long]
//     address: { type: String },
//   },

//   endingLocation: {
//     coordinates: { type: [Number] },
//     address: { type: String },
//   },

//   isActive: { type: Boolean, default: false },
// });

// module.exports = mongoose.model("Walk", walkSchema);


const mongoose = require("mongoose");

const walkSchema = new mongoose.Schema({
  walkId: { type: String, unique: true, required: true }, // shared between 2 users
  starterEmail: { type: String, required: true },
  stoperEmail: { type: String },
  wandererName: { type: String },
  walkerName: { type: String },
  receiverEmail: { type: String, required: true },
  startTime: { type: Date },
  stopTime: { type: Date },
  durationSelected: { type: Number, default: 20 },
  actualDuration: { type: Number }, // real minutes elapsed
  totalWalkTime: { type: Number },  // capped duration (effective)
  date: { type: Date, default: Date.now },

  startingLocation: {
    coordinates: { type: [Number], required: true }, // [lat, long]
    address: { type: String },
  },

  endingLocation: {
    coordinates: { type: [Number] },
    address: { type: String },
  },

  isActive: { type: Boolean, default: false },

  transaction: {
    transactionStatus: {
      type: String,
      enum: ["Pending", "Completed", "Failed"],
      default: "Pending",
    },
    amount: { type: Number, default: 0 }, // in INR
  },
});

module.exports = mongoose.model("Walk", walkSchema);
