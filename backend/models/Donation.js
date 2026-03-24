const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema({
  donor: String,
  amount: Number,
  project: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Donation", DonationSchema);