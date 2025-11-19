const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userSupportController");

router.post("/:email", ctrl.sendSupportMessage);
router.get("/:email", ctrl.getSupportMessagesForUser);

router.put("/resolve/:id", ctrl.updateResolution);

module.exports = router;
