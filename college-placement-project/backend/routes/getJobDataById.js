const express = require('express');
const router = express.Router();
const Jobs = require('../models/Jobs');

router.get('/applied-jobs/:id', async(req,res) =>{
    const id = req.params.id;
    const data = await Jobs.findById(id);

    return res.status(200).json({data, message : "Job find successfully"});
});

module.exports = router;