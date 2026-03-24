const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");


// Add Donation
router.post("/add", async (req, res) => {
  try {
    const donation = new Donation(req.body);
    const savedDonation = await donation.save();

    res.json(savedDonation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get Donations
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find();
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;