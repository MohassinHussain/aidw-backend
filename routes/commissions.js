const express = require('express')
const router = express.Router();

const {
    createCommission,
    markCommissionPaid,
    getCommissionByWalkId,
    getCommissionsOfWalker,
    getSumOfCommission
} = require('../controllers/commissionController')

router.post("/", createCommission);
router.post("/pay/:walkId", markCommissionPaid);
router.get("/:walkId", getCommissionByWalkId);
router.get("/walker/:email", getCommissionsOfWalker);
router.get("/sum/:email", getSumOfCommission);

module.exports = router;