const express = require('express');
const Student = require('../models/Student');
const Officer = require('../models/Officer');
const Admin = require('../models/Admin');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require("multer");
const path = require("path");

// storage config
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// only PDF allowed
const fileFilter = (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
        cb(null, true);
    } else {
        cb(new Error("Only PDF allowed"), false);
    }
};

// max size 5MB
const upload = multer({
    storage,
    fileFilter,
    // limits: { fileSize: 5 * 1024 * 1024 }
});


router.post("/register", upload.single("resume"), async (req, res) => {
    const { firstName, middleName, lastName, email, phone, password, role, class: studentClass, year, backlog, cgpa, urn, clgid, department } = req.body;
    if (role === "Student") {
        const studentExist = await Student.findOne({ email });
        if (studentExist) {
            return res.status(400).json({ message: "Student already register from this email!" });
        }

        if (firstName == '' || middleName == '' || lastName == '' || email == '' || phone == '' || password == '' ||
            role == '' || studentClass == '' || year == '' || backlog == '' || cgpa == '' || department == '') {
            return res.status(400).json({ message: "All field not be empty!" });
        }

        const hashedpass = await bcrypt.hash(password, 10);

        const student = new Student({
            firstName, middleName, lastName, email, phone, password: hashedpass, role, class: studentClass, year, backlog, cgpa, urn, department, resume: req.file.filename
        })

        await student.save();
        return res.status(200).json({ message: "Student register successfully!", resume: req.file.filename });
    }

    else if(role === 'Placement Officer'){
        const officerExist = await Officer.findOne({ email });
        if (officerExist) {
            return res.status(400).json({ message: "Student already register from this email!" });
        }

        if (firstName == '' || middleName == '' || lastName == '' || email == '' || phone == '' || password == '' ||
            role == '' || clgid == '' || department == '') {
            return res.status(400).json({ message: "All field not be empty!" });
        }

        const hashedpass = await bcrypt.hash(password, 10);

        const officer = new Officer({
            firstName, middleName, lastName, email, phone, password: hashedpass, role, clgid, department
        });

        await officer.save();
        return res.status(200).json({ message: "Officer register successfully!" });
    }

     else if(role === 'Admin'){
        const adminExist = await Admin.findOne({ email });
        if (adminExist) {
            return res.status(400).json({ message: "Student already register from this email!" });
        }

        if (email == '' || password == '' ||
            role == '') {
            return res.status(400).json({ message: "All field not be empty!" });
        }

        const hashedpass = await bcrypt.hash(password, 10);

        const admin = new Admin({
            firstName, middleName, lastName, email, phone, password: hashedpass, role, clgid, department
        });

        await admin.save();
        return res.status(200).json({ message: "Admin register successfully!" });
    }
});

module.exports = router;