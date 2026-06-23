const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.delete('/admin/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Student deleted successfully!" });
});

module.exports = router;