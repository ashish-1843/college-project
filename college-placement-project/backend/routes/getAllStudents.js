const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.get('/admin/students', async(req,res) =>{
    const student = await Student.find();
    return res.status(200).json({student, message : "Data get Successfully"
    });
});

module.exports = router;