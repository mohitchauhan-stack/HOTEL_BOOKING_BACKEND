const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

// REVIEWS - POST - ROUTE - CONTROLLER ------------------------------------------------------------------------------------
module.exports.createReview = async (req, res) => {
  // console.log("Review route reached!");
  // console.log(req.params);
  // console.log(req.body);
  let list = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  // console.log(newReview);

  list.reviews.push(newReview);

  await newReview.save();
  await list.save();

  req.flash("success", "New Review Created !");

  res.redirect(`/listings/${list.id}`);
};

// REVIEWS - DELETE - ROUTE - CONTROLLER ------------------------------------------------------------------------------------
module.exports.deleteReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);

  req.flash("success", "Review Deleted !");

  res.redirect(`/listings/${id}`);
};
