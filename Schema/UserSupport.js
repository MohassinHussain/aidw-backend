const mongoose = require("mongoose");

const UserSupportSchema = new mongoose.Schema({
  email: { type: String, required: true, index: true }, // user who sent the message
  issueTitle: { type: String, required: true },
  message: { type: String, default: "" },

  // store full user snapshot as requested
  userSnapshot: { type: Object },

  // admin resolution fields
  resolved: { type: Boolean, default: false },
  resolution: { type: String, default: "" },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

UserSupportSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("UserSupport", UserSupportSchema);
