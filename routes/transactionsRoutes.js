const express = require('express')
const router = express.Router();

const {
    createTransacedOfWalkId,
    getAllTransactionsOfCurrentUser,
    getTransactionsOfWalkId
} = require('../controllers/transactionsController')

router.post("/:walkId", createTransacedOfWalkId);
router.get("/user/:email", getAllTransactionsOfCurrentUser);
router.get("/:walkId", getTransactionsOfWalkId);

module.exports = router;