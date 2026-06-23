const express = require('express');
const router = express.Router();
const Interview = require('../models/InterviewQue');

router.post('/interview-question', async(req,res) =>{
    const {companyName, question, type, year, link} = req.body;

    if(companyName == "" || question == "" || type == "" || year == ""){
       return res.status(400).json({message : "Filled the input"});
    }

    const questionExist = await Interview.find({question});
    if(!questionExist){
        return res.status(400).json({message : "Question already exist"});
    }

    const newQuestion = new Interview({
        companyName, question, type, year, link
    });

    await newQuestion.save();

    return res.status(200).json({message : "Question saved successfully"});
});

module.exports = router;