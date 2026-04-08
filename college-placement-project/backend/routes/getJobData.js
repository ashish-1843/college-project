const express = require('express');
const router = express.Router();
const Job = require('../models/Jobs');

router.get('/placement-officer/jobs', async(req,res) =>{
    const data = await Job.find({});
    return res.status(200).json({data, message:"Data get successfully"});
});

module.exports = router;