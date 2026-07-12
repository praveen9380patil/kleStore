const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },

  password: {
    type: String,
    required: true,
  },

  token: {
    type: String,
    default: "",
  },

  role: {
    type: String,
    default: "user",
  },

  cart: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cart",
  },
});

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

module.exports = { User };