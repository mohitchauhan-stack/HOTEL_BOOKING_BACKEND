const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const { listSchema, reviewSchema } = require("./schema.js");

// LOGIN - AUTHENTICATION - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.isLoggedIn = (req, res, next) => {
  // console.log(req.path, "...", req.originalUrl);

  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in !");
    return res.redirect("/login");
  }
  next();
};

// REDIRECT - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

// LIST - OWNER - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;

  let list = await Listing.findById(id);
  if (!list.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "Access denied !!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

// REVIEW - AUTHOR - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;

  let review = await Review.findById(reviewId);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "Access denied !!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

// LIST - SCHEMA - VALIDATION - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.validateList = (req, res, next) => {
  let { error } = listSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// REVIEW - SCHEMA - VALIDATION - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};
