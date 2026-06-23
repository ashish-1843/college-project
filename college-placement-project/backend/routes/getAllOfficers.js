const express = require('express');
const router = express.Router();
const Officer = require('../models/Officer');

router.get('/admin/officers', async(req,res) =>{
    const officer = await Officer.find();
    return res.status(200).json({officer, message : "Data get Successfully"
    });
});

module.exports = router;