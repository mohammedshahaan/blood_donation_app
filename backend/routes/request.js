const express = require("express");
const Request = require("../models/Request");

const router = express.Router();

// Create blood request (POST /create)
router.post("/create", async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.status(201).json({ message: "Blood request created successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all blood requests (GET /)
// Optional query params: city, bloodGroup, hospital
router.get("/", async (req, res) => {
  try {
    const { city, bloodGroup, hospital } = req.query;

    // Build query object
    const query = {};
    if (city) query.city = { $regex: city, $options: "i" };
    if (bloodGroup) query.bloodGroup = { $regex: bloodGroup, $options: "i" };
    if (hospital) query.hospital = { $regex: hospital, $options: "i" };

    const requests = await Request.find(query);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

