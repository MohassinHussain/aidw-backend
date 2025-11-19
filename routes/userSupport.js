const express = require("express");
const router = express.Router();
const {
    sendSupportMessage,
    getSupportMessagesForUser,
    updateResolution
} = require("../controllers/userSupportController"); 

router.post("/:email", sendSupportMessage);
router.get("/get/:email", getSupportMessagesForUser);

router.put("/resolve/:id", updateResolution);

module.exports = router;
