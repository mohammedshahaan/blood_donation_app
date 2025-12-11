const express = require("express");
const Donor = require("../models/Donor");

const router = express.Router();

// Add donor
router.post("/add", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json({ message: "Donor added successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Search donors by city or blood group
router.get("/search", async (req, res) => {
  try {
    const { city, bloodGroup } = req.query;
    console.log("Search query:", req.query); // 👈 log inputs

    const donors = await Donor.find({
      city: { $regex: city, $options: "i" },
      bloodGroup: { $regex: bloodGroup, $options: "i" },
    });

    console.log("Search results:", donors); // 👈 log outputs
    res.json(donors);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
