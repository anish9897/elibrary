const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  subject: { type: String },
  year: { type: String },
  edition: { type: String },
  pdf: { type: String }
});

module.exports = mongoose.model("Book", bookSchema);