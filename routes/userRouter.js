const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

// SIGN - UP - GET ---------------------------------------------------------------------------------

router.get("/signup", (req, res) => {
  res.render("./users/signup.ejs");
});

// SIGN - UP - POST ---------------------------------------------------------------------------------
router.post(
  "/signup",
  wrapAsync(async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({ email, username });

      const registeredUser = await User.register(newUser, password);
      // console.log(registeredUser);

      req.login(registeredUser, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", "Welcome to VoyagerSoul");
        res.redirect("/listings");
      });
    } catch (error) {
      req.flash("error", error.message);
      res.redirect("/signup");
    }
  }),
);

// LOG - IN - GET ---------------------------------------------------------------------------------
router.get("/login", (req, res) => {
  res.render("./users/login.ejs");
});

// LOG - IN - POST ---------------------------------------------------------------------------------
router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  async (req, res) => {
    req.flash("success", "Welcome back to VoyagerSoul !");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  },
);

// LOG - OUT - GET ---------------------------------------------------------------------------------
router.get("/logout", (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next();
    }
    req.flash("success", "Log out successfull !");
    res.redirect("/listings");
  });
});

module.exports = router;
