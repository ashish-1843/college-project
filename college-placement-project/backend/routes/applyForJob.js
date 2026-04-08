const express = require('express');
const router = express.Router();
const Applications = require('../models/Applications');

router.post('/student/jobs', async (req, res) => {
    const { studentId, jobId } = req.body;

    const existing = await Applications.findOne({ studentId, jobId });

    if (existing) {
        return res.json({ message: "Already Applied" });
    }

    const application = new Applications({
        studentId,
        jobId
    });

    await application.save();

    return res.status(200).json({ message: "Job Applied Succcessfully" });
});

module.exports = router;