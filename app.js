const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

// EJS - SET - UP ----------------------------------------------------------------------------------
const path = require("path");

app.set("view engine", "ejs");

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
