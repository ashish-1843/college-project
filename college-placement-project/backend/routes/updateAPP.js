const express = require('express');
const router = express.Router();
const applications = require('../models/Applications');

router.put('/applications/:id', async(req,res) =>{
    await applications.findByIdAndUpdate(req.params.id, req.body);
    return res.status(200).json({message : "Application accepted!"});
});

module.exports = router;