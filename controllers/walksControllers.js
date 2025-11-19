const ReviewsRatings = require("../Schema/ReviewsRatings");
const Walk = require("../Schema/Walk");


const startWalk = async (req, res) => {
  try {
    const { walkId, starterEmail, receiverEmail, wandererName, walkerName, startingLocation, durationSelected } = req.body;

    if (!starterEmail || !receiverEmail || !startingLocation || !walkId) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    const walk = new Walk({
      walkId,
      starterEmail,
      receiverEmail,
      wandererName,
      walkerName,
      startTime: new Date(),
      startingLocation,
      durationSelected,
      isActive: true,
    });

    await walk.save();
    res.status(201).json({ success: true, walk });
  } catch (err) {
    console.error("Start Walk Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const stopWalk = async (req, res) => {
  try {
    const { endingLocation, stoperEmail, transactionDetails } = req.body;

    if (!endingLocation) {
      return res.status(400).json({ success: false, error: "Missing endingLocation" });
    }

    // find walk
    let walk = await Walk.findOne({ walkId: req.params.walkId });
    if (!walk) {
      return res.status(404).json({ success: false, error: "Walk not found" });
    }

    const stopTime = new Date();
    const actualDuration = Math.round((stopTime - walk.startTime) / 60000); // minutes
    const totalWalkTime = Math.min(actualDuration, walk.durationSelected);

    walk.stopTime = stopTime;
    walk.endingLocation = endingLocation;
    walk.isActive = false;
    walk.stoperEmail = stoperEmail || walk.stoperEmail;
    walk.actualDuration = actualDuration;
    walk.totalWalkTime = totalWalkTime;

    // ✅ attach transaction info if provided
    if (transactionDetails) {
      walk.transaction = {
        ...walk.transaction,
        ...transactionDetails,
      };
    }
    await walk.save();

    res.json({ success: true, walk });
  } catch (err) {
    console.error("Stop Walk Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

const getLimitedRecentWalksByEmail = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 0; // if limit=0 → no limit
    let query = Walk.find({
      $or: [
        { starterEmail: req.params.email },
        { receiverEmail: req.params.email },
      ],
    }).sort({ startTime: -1 });

    if (limit > 0) query = query.limit(limit);

    const walks = await query;
    res.json({ success: true, walks });
  } catch (err) {
    console.error("Fetch Walks Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

const addReviewOfWalk = async (req, res) => {
  try {
    const { walkId, submittedBy } = req.body;

    // check if already submitted by this user for this walk
    const existing = await ReviewsRatings.findOne({ walkId, submittedBy });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You have already submitted a review for this walk.",
      });
    }

    const review = new ReviewsRatings({ ...req.body, isSubmitted: true });
    await review.save();

    res.status(201).json({ success: true, review });
  } catch (err) {
    console.error("Submit review error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

const getWalkReviewsByWalkId = async (req, res) => {
  try {
    const reviews = await ReviewsRatings.find({ walkId: req.params.walkId });
    res.json({ success: true, reviews });
  } catch (err) {
    console.error("Fetch reviews error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

const getWalkReviewsByUserEmail = async (req, res) => {
  try {
    const reviews = await ReviewsRatings.find({ submittedBy: req.params.email });
    res.json({ success: true, reviews });
  } catch (err) {
    console.error("Fetch user reviews error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

const reviewsReceivedByUser = async (req, res) => {
  try {
    const { email } = req.params;
    const days = parseInt(req.query.days || "0", 10);

    const dateFilter =
      days > 0
        ? { dateSubmitted: { $gte: new Date(Date.now() - days * 86400000) } }
        : {};

    // Reviews where the walk involves 'email' but was NOT submitted by 'email'
    const reviews = await ReviewsRatings.find({
      $and: [
        {
          $or: [{ starterEmail: email }, { receiverEmail: email }],
        },
        { submittedBy: { $ne: email } },
        dateFilter,
      ],
    }).sort({ dateSubmitted: -1 });

    res.json({ success: true, reviews });
  } catch (err) {
    console.error("Fetch received reviews error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

const checkAWalkerIsActive = async (req, res) => {
  try {
    const { walkerEmail } = req.params;

    // find latest active walk for this walker
    const activeWalk = await Walk.findOne({
      receiverEmail: walkerEmail,
      isActive: true,
    }).sort({ startTime: -1 });

    if (activeWalk) {
      return res.json({
        busy: true,
        walkerName: activeWalk.walkerName,
        wandererName: activeWalk.wandererName,
        wandererEmail: activeWalk.wandererEmail,
        walkId: activeWalk.walkId,
      });
    }

    res.json({ busy: false });
  } catch (err) {
    console.error("Check busy error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};



module.exports = {
    startWalk,
    stopWalk,
    getLimitedRecentWalksByEmail,
    addReviewOfWalk,
    getWalkReviewsByWalkId,
    getWalkReviewsByUserEmail,
    reviewsReceivedByUser,
    checkAWalkerIsActive
}