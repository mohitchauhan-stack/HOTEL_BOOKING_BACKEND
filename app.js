const express = require("express");
const app = express();
const path = require("path");
const Listings = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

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

// HOME - ROUTE ------------------------------------------------------------------------------------
app.get("/listings", async (req, res) => {
  const allListings = await Listings.find({});
  res.render("./listings/listings.ejs", { allListings });
});

// NEW - ROUTE ------------------------------------------------------------------------------------
app.get("/listings/new", async (req, res) => {
  res.render("./listings/new.ejs");
});

// CREATE - ROUTE ------------------------------------------------------------------------------------
app.post("/listings", async (req, res, next) => {
  try {
    const newList = new Listings(req.body.list);
    await newList.save();
    res.redirect("/listings");
  } catch (err) {
    next(err);
  }
});

// EDIT - ROUTE ------------------------------------------------------------------------------------
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const list = await Listings.findById(id);
  res.render("./listings/edit.ejs", { list });
});

// UPDATE - ROUTE ------------------------------------------------------------------------------------
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listings.findByIdAndUpdate(id, { ...req.body.list });
  res.redirect(`/listings/${id}`);
});

// DELETE - ROUTE ------------------------------------------------------------------------------------
app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listings.findByIdAndDelete(id);
  res.redirect("/listings");
});

// SHOW - ROUTE ------------------------------------------------------------------------------------
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const list = await Listings.findById(id);
  res.render("./listings/show.ejs", { list });
});

// ERROR - HANDLING - MIDDLEWARE ------------------------------------------------------------------------------------
app.use((err, req, res, next) => {
  res.send("Something went worng");
});

app.listen(8080, () => {
  console.log("server is listening to port 8080.");
});
