const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Officer = require('../models/Officer');

router.put('/update/:id', async (req,res) =>{
      
    await Student.findByIdAndUpdate(req.params.id, req.body);
    return res.status(200).json({message : "Update data successfully!"});
});

module.exports = router;
