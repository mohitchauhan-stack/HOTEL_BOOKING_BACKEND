const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");

const { isLoggedIn, isOwner, validateList } = require("../middleware.js");

const listingController = require("../controllers/listingController.js");

// ROUTER.ROUTE - HOME (GET) - CREATE (POST) ------------------------------------------------------------------------------------
router
  .route("/")
  .get(wrapAsync(listingController.home))
  .post(isLoggedIn, validateList, wrapAsync(listingController.createList));

// NEW - ROUTE ------------------------------------------------------------------------------------
router.get("/new", isLoggedIn, wrapAsync(listingController.renderNewForm));

// ROUTER.ROUTE - UPDATE (PUT) - DELETE (DELETE) - SHOW (GET) ------------------------------------------------------------------------------------
router
  .route("/:id")
  .put(
    isOwner,
    isLoggedIn,
    validateList,
    wrapAsync(listingController.updateList),
  )
  .delete(
    isOwner,

    isLoggedIn,
    wrapAsync(listingController.deleteList),
  )
  .get(wrapAsync(listingController.showList));

// EDIT - ROUTE ------------------------------------------------------------------------------------
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,

  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
