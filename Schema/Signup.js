

// // Schema/Signup.js
// const mongoose = require('mongoose');

// const signupSchema = new mongoose.Schema({
//   name: String,
//   username: String,
//   phone: String,
//   email: { type: String, unique: true },
//   password: String,
//   address: {
//     flat: String,
//     fullAddress: String,
//     coordinates: String
//   },
//   interests: [String],
//   occupation: String,
//   company: String,
//   designation: String,
//   idProof: String,
//   idNumber: String,
//   location: {
//     type: { type: String, default: "Point" },
//     coordinates: { type: [Number], default: [0, 0] }
//   },
//   isWalker: Boolean,
//   connections: [
//     {
//       email: String,
//       connectionStatus: String,
//       youSent: Boolean
//     }
//   ],

//   // ✅ NEW FIELD
//   SOSAttachments: [
//     {
//       name: String,
//       phone: String,
//       email: String
//     }
//   ],

//   sosSentTo: [
//   {
//     name: String,
//     phone: String,
//     email: String,
//     sentAt: { type: Date, default: Date.now }
//   }
// ]
// });

// signupSchema.index({ location: "2dsphere" });
// module.exports = mongoose.model("Signup", signupSchema);

// Schema/Signup.js
const mongoose = require('mongoose');

const signupSchema = new mongoose.Schema({
  name: String,
  username: String,
  phone: String,
  email: { type: String, unique: true },
  password: String,
  address: {
    flat: String,
    fullAddress: String,
    coordinates: String
  },
  interests: [String],
  occupation: String,
  company: String,
  designation: String,
  idProof: String,
  idNumber: String,

  // 🟢 New Profile Preferences
  walkingPace: {
    type: String,
    enum: ["fast", "medium", "slow", "Fast", "Medium", "Slow"],
    default: "medium"
  },
  ageGroup: { type: String, enum: ['18-25', '25-30', '30-40', '40-50', '>50'], default: '18-25' },
  genderPreference: {
    type: String,
    enum: ["male", "female", "others", "Male", "Female", "Others"],
    default: "others"
  },

  conversationLevel: { type: String, enum: ['Outgoing', 'Medium', 'Normal', 'Introvert', 'Ambivert', 'outgoing', 'medium', 'normal', 'introvert', 'ambivert'], default: 'Normal' },
  languagesSpoken: [{ type: String }],

  location: {
    type: { type: String, default: "Point" },
    coordinates: { type: [Number], default: [0, 0] }
  },
  isWalker: Boolean,
  connections: [
    {
      email: String,
      connectionStatus: String,
      youSent: Boolean
    }
  ],

  // ✅ Existing SOS fields
  SOSAttachments: [
    {
      name: String,
      phone: String,
      email: String
    }
  ],

  sosSentTo: [
    {
      name: String,
      phone: String,
      email: String,
      sentAt: { type: Date, default: Date.now }
    }
  ]
});

signupSchema.index({ location: "2dsphere" });
module.exports = mongoose.model("Signup", signupSchema);
