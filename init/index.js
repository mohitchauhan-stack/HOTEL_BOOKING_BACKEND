const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/listing.js");

// DB - CONNECTION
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

// INITIALIZE - DATA
const initData = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(data.data);
  console.log("Bulk data was initialied");
};

initData();
