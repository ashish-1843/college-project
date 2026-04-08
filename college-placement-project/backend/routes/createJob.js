const express = require('express');
const router = express.Router();
const Jobs = require('../models/Jobs');

router.post('/placement-officer/create-jobs', async(req,res) =>{
    const {companyName, jobLevel,jobType, jobRole, jobDescription, jobLocation, package, requireSkills, jobResponsibility} = req.body;

    if(companyName == '' || jobLevel == '' || jobType == '' || jobRole == '' || jobLocation == '' || jobDescription == '' || package == '' ||
        requireSkills == ''  || jobResponsibility == ''){
            return res.status(400).json({message : "All fields not be empty"});
    }

    const newjob = new Jobs({
        companyName, jobLevel, jobType, jobRole, jobDescription, package, requireSkills, jobLocation, jobResponsibility
    });

    await newjob.save();

    return res.status(200).json({message : "Job created successfully"});
});

module.exports = router;