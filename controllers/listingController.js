const Listing = require("../models/listing");

// HOME - ROUTE - CONTROLLER ------------------------------------------------------------------------------------
module.exports.home = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("./listings/listings.ejs", { allListings });
};

// NEW - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.renderNewForm = async (req, res) => {
  res.render("./listings/new.ejs");
};

// CREATE - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.createList = async (req, res, next) => {
  const newList = new Listing(req.body.list);
  newList.owner = req.user._id;
  await newList.save();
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

  res.render("./listings/edit.ejs", { list });
};

// UPDATE - ROUTE  - CONTROLLER ------------------------------------------------------------------------------------
module.exports.updateList = async (req, res) => {
  let { id } = req.params;

  await Listing.findByIdAndUpdate(id, { ...req.body.list });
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
