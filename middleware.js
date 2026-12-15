const Listing = require("./models/listing");
const ExpressError = require("./utils/ExpressError.js");
const { listSchema, reviewSchema } = require("./schema.js");

module.exports.isLoggedIn = (req, res, next) => {
  // console.log(req.path, "...", req.originalUrl);

  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in !");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;

  let list = await Listing.findById(id);
  if (!list.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "Access denied !!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

// SCHEMA - VALIDATION - MIDDLEWARE ------------------------------------------------------------------------------------
module.exports.validateList = (req, res, next) => {
  let { error } = listSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// SCHEMA - VALIDATION - MIDDLEWARE -----------------------------------------------------------------------------------
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};
