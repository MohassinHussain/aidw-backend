const express = require("express");
const {
  uploadUserProfilePicture,
  getUserProfilePicture,
  getAllProfilePictures,
} = require("../controllers/userProfilePictureController");

const router = express.Router();

router.post("/upload", uploadUserProfilePicture);
router.get("/:email", getUserProfilePicture);
router.get("/get-all", getAllProfilePictures);


module.exports = router;
