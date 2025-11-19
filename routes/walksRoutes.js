const express = require('express')
const router = express.Router();

const {
    startWalk,
    stopWalk,
    addReviewOfWalk,
    getLimitedRecentWalksByEmail,
    getWalkReviewsByWalkId,
    getWalkReviewsByUserEmail,
    reviewsReceivedByUser,
    checkAWalkerIsActive
} = require('../controllers/walksControllers')

router.post("/start", startWalk);
router.post("/stop/:walkId", stopWalk);
router.get("/:email", getLimitedRecentWalksByEmail);
router.post("/reviews", addReviewOfWalk);
router.get("/reviews/:walkId", getWalkReviewsByWalkId);
router.get("/reviews/user/:email", getWalkReviewsByUserEmail);
router.get("/reviews/received/:email", reviewsReceivedByUser);
router.get("/check-busy/:walkerEmail", checkAWalkerIsActive);


module.exports = router;