const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    filename: {
      type: String,
      required: true,
      default: "some file",
    },

    url: {
      type: String,
      default:
        "https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?q=80&w=1620&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      set: (v) =>
        v === ""
          ? "https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?q=80&w=1620&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          : v,
    },
  },
  price: {
    type: Number,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  country: {
    type: String,
    required: true,
  },
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;

// ************************************************************************************************************************

// const mongoose = require("mongoose");
// const reviews = require("./review");
// const { ref } = require("joi");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   description: String,
//   image: {
//     filename: {
//       type: String,
//       default: "listingimage",
//     },
//     url: {
//       type: String,
//       default:
//         "https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?q=80&w=2146&auto=format&fit=crop",
//       set: (v) =>
//         v === ""
//           ? "https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?q=80&w=2146&auto=format&fit=crop"
//           : v,
//     },
//   },
//   price: Number,
//   location: String,
//   country: String,
//   reviews: [
//     {
//       type: Schema.Types.ObjectId,
//       ref: "Review",
//     },
//   ],
// });

// const Listing = mongoose.model("Listing", listingSchema);

// module.exports = Listing;
