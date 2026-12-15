const Listing = require("../models/listing");

// HOME - ROUTE - CONTROLLER ------------------------------------------------------------------------------------
module.exports.home = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("./listings/listings.ejs", { allListings });
};
