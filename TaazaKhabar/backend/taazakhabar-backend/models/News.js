const mongoose = require("mongoose");

const NewsSchema = new mongoose.Schema({
  title: String,
  content: { type: String, required: true },
  url: { type: String, unique: true },
  analysis: {
    stock: String,
    recommendation: String,
    reason: String,
    disclaimer: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("News", NewsSchema);
