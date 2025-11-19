const express = require('express')
const router = express.Router();

const {
    saveDonationPreference,
    getDonationPreference
} = require('../controllers/donationController')

router.post("/save", saveDonationPreference);
router.get("/:email", getDonationPreference);


module.exports = router;