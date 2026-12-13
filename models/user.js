const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-loacal-mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
});

User.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
