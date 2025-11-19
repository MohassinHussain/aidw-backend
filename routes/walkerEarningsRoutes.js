const express = require('express')
const router = express.Router();

const {
    addWalkerEarnings,
    getAllEarningsOfCurrentWalker,
    deductCommission
} = require('../controllers/walkerEarningsController');

router.post("/add", addWalkerEarnings);
router.get("/user/myearnings/:email", getAllEarningsOfCurrentWalker);
router.put("/deduct", deductCommission);


module.exports = router;