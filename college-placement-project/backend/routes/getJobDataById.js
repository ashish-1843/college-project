const express = require('express');
const router = express.Router();
const Jobs = require('../models/Jobs');
const Applications = require('../models/Applications');

router.get('/applied-jobs/:studentId', async(req,res) =>{
     try {
        const { studentId } = req.params;
        console.log(studentId);
    
        const applications = await Applications.find({ studentId })
          .populate("jobId"); 
          
        // ❗ handle empty case
        if (applications.length === 0) {
          return res.json({
            data: [],
            message: "No jobs applied yet"
          });
        }
    
        // 🎯 extract only job data
        res.status(200).json({applications});
    
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
      }
});

module.exports = router;