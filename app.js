if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

console.log(process.env);

const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");

const listingRouter = require("./routes/listingRouter.js");
const reviewRouter = require("./routes/reviewRouter.js");
const userRouter = require("./routes/userRouter.js");

const session = require("express-session");
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

// DB - CONNECTION ---------------------------------------------------------------------------------
const mongoose = require("mongoose");

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

// EJS - SET - UP ----------------------------------------------------------------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join("./public")));

// EXPRESS - SESSIONS - SET - UP ----------------------------------------------------------------------------------
const sessionOptions = {
  secret: "mysupersecretcode",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

// INDEX - ROUTE -----------------------------------------------------------------------------------
app.get("/", (req, res) => {
  res.send("iam root");
});

app.use(session(sessionOptions));
app.use(flash());

// passport -/- passport-local -/- passport-local-mongoose & local-strategy - implimentation - middlewares --------------------------------
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// LOCALS - FLASH - MIDDLEWARE ------------------------------------------------------------------------------------
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");

  res.locals.currUser = req.user;
  next();
});

// DEMO - USER - ROUTE ------------------------------------------------------------------------------------
// app.get("/demouser", async (req, res) => {
//   let fakeUser = new User({
//     email: "demo@gamil.com",
//     username: "DemonName",
//   });

//   let registeredUser = await User.register(fakeUser, "helloworld");
//   res.send(registeredUser);
// });

// LISTINGS - ROUTER - USE ------------------------------------------------------------------------------------
app.use("/listings", listingRouter);

// REVIEWS - ROUTER - USE ------------------------------------------------------------------------------------
app.use("/listings/:id/reviews", reviewRouter);

// USRS - ROUTER - USE ------------------------------------------------------------------------------------
app.use("/", userRouter);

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
