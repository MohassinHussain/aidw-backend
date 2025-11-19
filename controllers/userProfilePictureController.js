const UserProfilePicture = require("../Schema/UserProfilePicture");
const cloudinary = require("../services/cloudinary");

const uploadUserProfilePicture = async (req, res) => {
  try {
    const { base64, email, username } = req.body;

    if (!email || !base64) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const uploaded = await cloudinary.uploader.upload(base64, {
      folder: "aidW/profilePictures",
    });

    const pic = await UserProfilePicture.findOneAndUpdate(
      { email },
      {
        username,
        imageUrl: uploaded.secure_url,
        uploadTime: new Date(),
      },
      { upsert: true, new: true }
    );

    res.json({ success: true, picture: pic });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
};

// Get picture by Email
const getUserProfilePicture = async (req, res) => {
  try {
    const { email } = req.params;
    const pic = await UserProfilePicture.findOne({ email });

    res.json({ success: true, picture: pic });
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch" });
  }
};

// Get all
const getAllProfilePictures = async (req, res) => {
  try {
    const pics = await UserProfilePicture.find().sort({ uploadTime: -1 });

    res.json({ success: true, pictures: pics });
  } catch (err) {
    console.error("Fetch all error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch" });
  }
};

module.exports = {
  uploadUserProfilePicture,
  getUserProfilePicture,
  getAllProfilePictures,
};
