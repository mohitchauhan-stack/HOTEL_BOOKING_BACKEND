const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

// HOME - ROUTE - CONTROLLER ------------------------------------------------------------------------------------
module.exports.home = async (req, res) => {
  let { category } = req.query;
  let filter = {};

  if (category) {
    filter.category = category;
  }

  const allListings = await Listing.find(filter);
  res.render("./listings/listings.ejs", { allListings, category });
};

// NEW - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.renderNewForm = async (req, res) => {
  res.render("./listings/new.ejs");
};

// CREATE - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.createList = async (req, res, next) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.list.location,
      limit: 1,
    })
    .send();

  let url = req.file.path;
  let filename = req.file.filename;

  const newList = new Listing(req.body.list);

  newList.owner = req.user._id;
  newList.image = { url, filename };
  newList.geometry = response.body.features[0].geometry;

  let savedList = await newList.save();
  console.log(savedList);

  req.flash("success", "New List Created !");
  res.redirect("/listings");
};

// SHOW - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.showList = async (req, res) => {
  let { id } = req.params;
  const list = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");

  if (!list) {
    req.flash("error", "List does not exist !");
    return res.redirect("/listings");
  }

  // console.log(list.owner.username);

  res.render("./listings/show.ejs", { list });
};

// EDIT - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const list = await Listing.findById(id);

  if (!list) {
    req.flash("error", "List does not exist !");
    return res.redirect("/listings");
  }

  let originalImgUrl = list.image.url;
  originalImgUrl = originalImgUrl.replace("/uploads", "/uploads/h_300,w_250");

  res.render("./listings/edit.ejs", { list, originalImgUrl });
};

// UPDATE - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.updateList = async (req, res) => {
  let { id } = req.params;

  let updatedList = await Listing.findByIdAndUpdate(id, { ...req.body.list });

  if (typeof req.file != "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    updatedList.image = { url, filename };

    await updatedList.save();
  }

  req.flash("success", "List Updated !");
  res.redirect(`/listings/${id}`);
};

// DELETE - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.deleteList = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "List Deleted !");

  res.redirect("/listings");
};
