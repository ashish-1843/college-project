const express = require('express');
const router = express.Router();
const Questions = require('../models/CodingQue');

router.post('/coding-question', async(req,res) =>{
    const {companyName, question, type, year} = req.body;

    if(companyName == "" || question == "" || type == "" || year == ""){
       return res.status(400).json({message : "Filled the input"});
    }

    const questionExist = await Questions.find({question});
    if(!questionExist){
        return res.status(400).json({message : "Question already exist"});
    }

    const newQuestion = new Questions({
        companyName, question, type, year
    });

    await newQuestion.save();

    return res.status(200).json({message : "Question saved successfully"});
});

module.exports = router;