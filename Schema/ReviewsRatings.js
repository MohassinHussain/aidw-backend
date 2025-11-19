// // models/ReviewsRatings.js
// const mongoose = require("mongoose");

// const ReviewsRatingsSchema = new mongoose.Schema({
//   walkId: { type: String, required: true },
//   starterEmail: { type: String, required: true },
//   receiverEmail: { type: String, required: true },
//   rate: { type: Number, required: true },
//   review: { type: String, default: "Walk was good!!" },
//   submittedBy: { type: String, required: true },
//   username: { type: String, required: true },
//   dateSubmitted: { type: Date, default: Date.now },
// });

// // export default mongoose.model("ReviewsRatings", ReviewsRatingsSchema);

// module.exports = mongoose.model("ReviewsRatings", ReviewsRatingsSchema);


// models/ReviewsRatings.js
const mongoose = require("mongoose");

const ReviewsRatingsSchema = new mongoose.Schema({
  walkId: { type: String, required: true },
  starterEmail: { type: String, required: true },
  receiverEmail: { type: String, required: true },
  rate: { type: Number, required: true },
  review: { type: String, default: "Walk was good!!" },
  submittedBy: { type: String, required: true }, // email of reviewer
  username: { type: String, required: true },
  isSubmitted: { type: Boolean, default: false }, //   NEW FIELD
  dateSubmitted: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ReviewsRatings", ReviewsRatingsSchema);
