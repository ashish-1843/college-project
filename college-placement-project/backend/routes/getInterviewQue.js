const express = require('express');
const router = express.Router();
const Questions = require('../models/InterviewQue');

router.get('/interview-questions', async(req,res) =>{
    const question = await Questions.find();
    return res.status(200).json({question, message : "Data get successfully"})
});

module.exports = router;