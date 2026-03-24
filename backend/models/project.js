const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  name: String,
  location: String,
  budget: Number,
  status: String,
  beneficiaries: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Project", ProjectSchema);