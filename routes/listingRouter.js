const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");

const { isLoggedIn, isOwner, validateList } = require("../middleware.js");

const listingController = require("../controllers/listingController.js");

// HOME - ROUTE ------------------------------------------------------------------------------------
router.get("/", wrapAsync(listingController.home));

// NEW - ROUTE ------------------------------------------------------------------------------------
router.get("/new", isLoggedIn, wrapAsync(listingController.renderNewForm));

// CREATE - ROUTE ------------------------------------------------------------------------------------
router.post(
  "/",
  isLoggedIn,
  validateList,
  wrapAsync(listingController.createList),
);

// EDIT - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,

  wrapAsync(listingController.renderEditForm),
);

// UPDATE - ROUTE ------------------------------------------------------------------------------------
router.put(
  "/:id",
  isOwner,
  isLoggedIn,
  validateList,
  wrapAsync(listingController.updateList),
);

// DELETE - ROUTE ------------------------------------------------------------------------------------
router.delete(
  "/:id",
  isOwner,

  isLoggedIn,
  wrapAsync(listingController.deleteList),
);

// SHOW - ROUTE ------------------------------------------------------------------------------------
router.get("/:id", wrapAsync(listingController.showList));

module.exports = router;
