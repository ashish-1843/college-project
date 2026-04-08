const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Officer = require('../models/Officer');


router.get('/user/:id', async (req,res) =>{
    let user = await Student.findById(req.params.id);

    if(!user){
        user = await Officer.findById(req.params.id);
    }
    return res.status(200).json(user);
});

module.exports = router;