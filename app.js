const express = require("express");
const app = express();
const path = require("path");
const Listings = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listSchema } = require("./schema.js");

// EJS - SET - UP ----------------------------------------------------------------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join("./public")));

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

// INDEX - ROUTE -----------------------------------------------------------------------------------
app.get("/", (req, res) => {
  res.send("iam root");
});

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
app.get(
  "/listings",
  wrapAsync(async (req, res) => {
    const allListings = await Listings.find({});
    res.render("./listings/listings.ejs", { allListings });
  }),
);

// NEW - ROUTE ------------------------------------------------------------------------------------
app.get(
  "/listings/new",
  wrapAsync(async (req, res) => {
    res.render("./listings/new.ejs");
  }),
);

// CREATE - ROUTE ------------------------------------------------------------------------------------
app.post(
  "/listings",
  validateList,
  wrapAsync(async (req, res, next) => {
    const newList = new Listings(req.body.list);
    await newList.save();
    res.redirect("/listings");
  }),
);

// EDIT - ROUTE ------------------------------------------------------------------------------------
app.get(
  "/listings/:id/edit",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const list = await Listings.findById(id);
    res.render("./listings/edit.ejs", { list });
  }),
);

// UPDATE - ROUTE ------------------------------------------------------------------------------------
app.put(
  "/listings/:id",
  validateList,
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listings.findByIdAndUpdate(id, { ...req.body.list });
    res.redirect(`/listings/${id}`);
  }),
);

// DELETE - ROUTE ------------------------------------------------------------------------------------
app.delete(
  "/listings/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listings.findByIdAndDelete(id);
    res.redirect("/listings");
  }),
);

// SHOW - ROUTE ------------------------------------------------------------------------------------
app.get(
  "/listings/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const list = await Listings.findById(id);
    res.render("./listings/show.ejs", { list });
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
