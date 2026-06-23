const express = require('express');
const Student = require('../models/Student');
const Officer = require('../models/Officer');
const Admin = require('../models/Admin');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (email == '' || password == '') {
    return res.status(500).json({ message: "Fill the fields" });
  }

  let user = await Student.findOne({ email });
  let role = 'Student';

  if (!user) {
    user = await Officer.findOne({email});
    role = 'Placement Officer';
  }

  if(!user){
    user = await Admin.findOne({email});
    role = 'Admin';
  }

   if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

  const isMatch = await bcrypt.compare(
    String(password),
    String(user.password));
  if (!isMatch) {
    return res.status(400).json({ message: "Email or password is not valid!" });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return res.json({
    message: "Login successful",
    token,
    student: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
});

module.exports = router;