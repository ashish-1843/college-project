const express = require('express');
const router = express.Router();
const Job = require('../models/Jobs');

router.delete('/placement-officer/jobs/:id', async (req, res) => {
    await Job.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Job deleted successfully!" });
});

module.exports = router;