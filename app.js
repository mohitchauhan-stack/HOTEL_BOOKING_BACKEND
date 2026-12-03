const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");

// EJS - SET - UP ----------------------------------------------------------------------------------
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// DB - CONNECTION ---------------------------------------------------------------------------------
main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

// INDEX - ROUTE -----------------------------------------------------------------------------------
app.get("/", (req, res) => {
  res.send("Hi, Iam root");
});

// HOME - ROUTE ------------------------------------------------------------------------------------
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings.ejs", { allListings });
});

// NEW - ROUTE ------------------------------------------------------------------------------------
app.get("/listings/new", async (req, res) => {
  res.render("new.ejs");
});

// CREATE - ROUTE ------------------------------------------------------------------------------------
app.post("/listings", async (req, res) => {
  const newListing = new Listing(req.body.list);
  await newListing.save();
  console.log(newListing);
  res.redirect("/listings");
});

// EDIT - ROUTE ------------------------------------------------------------------------------------
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const list = await Listing.findById(id);
  res.render("edit.ejs", { list });
});

// UPDATE - ROUTE ------------------------------------------------------------------------------------
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.list });
  res.redirect(`/listings/${id}`);
});

// SHOW - ROUTE ------------------------------------------------------------------------------------
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const list = await Listing.findById(id);
  res.render("showList.ejs", { list });
});

// // TEST - LISTING - ROUTE -----------------------------------------------------------------------
// app.get("/testListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "I am the Title.",
//     description: "I am the description.",
//     image: {
//       url: "I am URL",
//     },
//     price: 12000,
//     location: "I am the Location.",
//     contry: "I am the Contry.",
//   });

//   await sampleListing.save();
//   console.log("sample was saved");
//   res.send("successfull testing");
// });

app.listen(8080, () => {
  console.log("server is listening on port 8080.");
});
