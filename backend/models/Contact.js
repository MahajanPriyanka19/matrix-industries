const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
  type: String,
  required: true,
  minlength: 3,
  maxlength: 50,
  trim: true,
},

    email: {
  type: String,
  required: true,
  lowercase: true,
  trim: true,
  match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
},

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      trim: true,
    },

   message: {
  type: String,
  required: true,
  minlength: 20,
  maxlength: 1000,
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", contactSchema);