const User = require("../models/user.js");

// SIGN - UP - GET ---------------------------------------------------------------------------------
module.exports.renderSignupform = (req, res) => {
  res.render("./users/signup.ejs");
};

// SIGN - UP - POST ---------------------------------------------------------------------------------
module.exports.signupUser = async (req, res) => {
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
};

// LOG - IN - GET ---------------------------------------------------------------------------------
module.exports.renderLoginform = (req, res) => {
  res.render("./users/login.ejs");
};

// LOG - IN - POST ---------------------------------------------------------------------------------
module.exports.loginUser = async (req, res) => {
  req.flash("success", "Welcome back to VoyagerSoul !");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};
// LOG - OUT - GET ---------------------------------------------------------------------------------
module.exports.logoutUser = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next();
    }
    req.flash("success", "Log out successfull !");
    res.redirect("/listings");
  });
};
