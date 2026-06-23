const express = require('express');
const router = express.Router();
const Applications = require('../models/Applications');

router.get("/applied-jobs/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;
    console.log(studentId);

    const applications = await Applications.find({ studentId })
      .populate("jobId"); 
      
    // ❗ handle empty case
    if (applications.length === 0) {
      return res.json({
        data: [],
        message: "No jobs applied yet"
      });
    }

    // 🎯 extract only job data
    const jobs = applications.map(app => app.jobId);

    res.json({
      data: jobs,
      message: "Jobs fetched successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;