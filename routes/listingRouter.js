const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");

const { isLoggedIn, isOwner, validateList } = require("../middleware.js");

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
  isLoggedIn,
  wrapAsync(async (req, res) => {
    res.render("./listings/new.ejs");
  }),
);

// CREATE - ROUTE ------------------------------------------------------------------------------------
router.post(
  "/",
  isLoggedIn,
  validateList,
  wrapAsync(async (req, res, next) => {
    const newList = new Listing(req.body.list);
    newList.owner = req.user._id;
    await newList.save();
    req.flash("success", "New List Created !");
    res.redirect("/listings");
  }),
);

// EDIT - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,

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
  isOwner,
  isLoggedIn,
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
  isOwner,

  isLoggedIn,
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
    const list = await Listing.findById(id)
      .populate({
        path: "reviews",
        populate: {
          path: "author",
        },
      })
      .populate("owner");

    if (!list) {
      req.flash("error", "List does not exist !");
      return res.redirect("/listings");
    }

    // console.log(list.owner.username);

    res.render("./listings/show.ejs", { list });
  }),
);

module.exports = router;
