const express = require('express')
const router = express.Router();
const {
    sendConnectionRequest, 
    connectionsOfCurrentUser, 
    updateUsersConnectionStatus, 
    updateLocationOfUser,
    getUserByEamil,
    updateUserById,
    getUserNearById,
    getUserChatHistoryOfUsers,
    getAllUsers,
    addSosAttachmentsList,
    getSosAttachmentsOfAUserByEmail,
    triggerSosByID
} = require("../controllers/userControllers"); 


router.post("/connections/send-request", sendConnectionRequest);
router.get("/connections/:email", connectionsOfCurrentUser);
router.put("/connections/update-status", updateUsersConnectionStatus);
router.put("/update-location/:id", updateLocationOfUser);
router.get("/:email", getUserByEamil);
router.put("/update-user/:id", updateUserById);
router.get("/nearby/:id", getUserNearById);
router.get("/chat/history", getUserChatHistoryOfUsers);
router.get("/all-users/fetch-all-users", getAllUsers);
router.put("/:id/sos", addSosAttachmentsList);
router.get("/:email/sos", getSosAttachmentsOfAUserByEmail);
router.post("/:id/sos-trigger", triggerSosByID);

router.get("/user/availability/:email", async (req, res) => {
  const user = await Signup.findOne({ email: req.params.email });
  res.json({ available: user?.available ?? false });
});


// router.post("/user-profile-pictures/get-all", getAllProfilePictures);
// router.post("/user-profile-pictures/:email", getUserProfilePicture);
// router.post("/user-profile-pictures/:email", uploadUserProfilePicture);



// ignore this one since same attachments
// router.get("/:email/sos", async (req, res) => {
//   try {
//     const { email } = req.params;
//     const user = await Signup.findOne({ email }).select("SOSAttachments");

//     if (!user) return res.status(404).json({ message: "User not found" });

//     res.json({ message: "SOS attachments fetched", data: user.SOSAttachments });
//   } catch (err) {
//     console.error("Fetch SOS error:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });



module.exports = router;