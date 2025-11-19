const mongoose = require("mongoose");

const UserProfilePictureSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String },
  imageUrl: { type: String, required: true },
  uploadTime: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserProfilePicture", UserProfilePictureSchema);
