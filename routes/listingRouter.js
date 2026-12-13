const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listSchema } = require("../schema.js");
const Listing = require("../models/listing.js");

// SCHEMA - VALIDATION - MIDDLEWARE -----------------------------------------------------------------------------------
const validateList = (req, res, next) => {
  let { error } = listSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// HOME - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("./listings/listings.ejs", { allListings });
  }),
);

// NEW - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/new",
  wrapAsync(async (req, res) => {
    res.render("./listings/new.ejs");
  }),
);

// CREATE - ROUTE ------------------------------------------------------------------------------------
router.post(
  "/",
  validateList,
  wrapAsync(async (req, res, next) => {
    const newList = new Listing(req.body.list);
    await newList.save();
    req.flash("success", "New List Created !");
    res.redirect("/listings");
  }),
);

// EDIT - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/:id/edit",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id);

    if (!list) {
      req.flash("error", "List does not exist !");
      return res.redirect("/listings");
    }

    res.render("./listings/edit.ejs", { list });
  }),
);

// UPDATE - ROUTE ------------------------------------------------------------------------------------
router.put(
  "/:id",
  validateList,
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.list });
    req.flash("success", "List Updated !");

    res.redirect(`/listings/${id}`);
  }),
);

// DELETE - ROUTE ------------------------------------------------------------------------------------
router.delete(
  "/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "List Deleted !");

    res.redirect("/listings");
  }),
);

// SHOW - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id).populate("reviews");

    if (!list) {
      req.flash("error", "List does not exist !");
      return res.redirect("/listings");
    }

    res.render("./listings/show.ejs", { list });
  }),
);

module.exports = router;
