const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/userController.js");

// SIGN - UP - GET ---------------------------------------------------------------------------------
router.get("/signup", userController.renderSignupform);

// SIGN - UP - POST ---------------------------------------------------------------------------------
router.post("/signup", wrapAsync(userController.signupUser));

// LOG - IN - GET ---------------------------------------------------------------------------------
router.get("/login", userController.renderLoginform);

// LOG - IN - POST ---------------------------------------------------------------------------------
router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userController.loginUser,
);

// LOG - OUT - GET ---------------------------------------------------------------------------------
router.get("/logout", userController.logoutUser);

module.exports = router;
