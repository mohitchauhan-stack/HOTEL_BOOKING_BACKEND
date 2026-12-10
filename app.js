const express = require("express");
const app = express();
const path = require("path");
const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listSchema, reviewSchema } = require("./schema.js");

const listings = require("./routes/listings.js");

// EJS - SET - UP ----------------------------------------------------------------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join("./public")));

// DB - CONNECTION ---------------------------------------------------------------------------------
const mongoose = require("mongoose");
const review = require("./models/review.js");
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

// INDEX - ROUTE -----------------------------------------------------------------------------------
app.get("/", (req, res) => {
  res.send("iam root");
});

// SCHEMA - VALIDATION - MIDDLEWARE -----------------------------------------------------------------------------------

const validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// LISTINGS - ROUTER - USE ------------------------------------------------------------------------------------
app.use("/listings", listings);

// REVIEWS - POST - ROUTE ------------------------------------------------------------------------------------
app.post(
  "/listings/:id/review",
  validateReview,
  wrapAsync(async (req, res) => {
    let list = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    list.reviews.push(newReview);

    await newReview.save();
    await list.save();

    res.redirect(`/listings/${list.id}`);
  }),
);

// REVIEWS - DELETE - ROUTE ------------------------------------------------------------------------------------
app.delete(
  "/listings/:id/reviews/:reviewId",
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`);
  }),
);

// ERROR - HANDLING - MIDDLEWARE - TEST ------------------------------------------------------------------------------------
app.all("/{*splat}", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

// ERROR - HANDLING - MIDDLEWARE ------------------------------------------------------------------------------------
app.use((err, req, res, next) => {
  let { status = 500, message = "Something went wrong" } = err;
  res.render("Error.ejs", { message });
  // res.status(status).send(message);
});

app.listen(8080, () => {
  console.log("server is listening to port 8080.");
});
