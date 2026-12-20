const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");

const { isLoggedIn, isOwner, validateList } = require("../middleware.js");

const listingController = require("../controllers/listingController.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// ROUTER.ROUTE - HOME (GET) - CREATE (POST) ------------------------------------------------------------------------------------
router
  .route("/")
  .get(wrapAsync(listingController.home))
  .post(
    isLoggedIn,
    validateList,
    upload.single("list[image][url]"),
    wrapAsync(listingController.createList),
  );

// NEW - ROUTE ------------------------------------------------------------------------------------
router.get("/new", isLoggedIn, wrapAsync(listingController.renderNewForm));

// ROUTER.ROUTE - UPDATE (PUT) - DELETE (DELETE) - SHOW (GET) ------------------------------------------------------------------------------------
router
  .route("/:id")
  .put(
    isOwner,
    isLoggedIn,
    upload.single("list[image][url]"),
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
