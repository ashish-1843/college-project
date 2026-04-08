const express = require('express');
const router = express.Router();
const Applications = require('../models/Applications');

router.get("/applications/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;

    const applications = await Applications.find({ jobId })
      .populate("studentId") // 👈 fetch student details
      .populate("jobId");    // optional

    res.json(applications);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;