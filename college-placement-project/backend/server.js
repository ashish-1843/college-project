const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

const registerRoute = require("./routes/register");
const loginRoute = require("./routes/login");
const dashboard = require("./routes/getData");
const update = require('./routes/update');
const newjob = require('./routes/createJob');
const getjobdata = require('./routes/getJobData');
const deletejob = require('./routes/deletejob');
const applications = require('./routes/applyForJob');
const findjobs = require('./routes/findAppliedJobs');
const getjobdatabyid = require('./routes/getJobDataById');
const updateApp = require('./routes/updateAPP');
const newCodingQuestion = require('./routes/newCodingQue');
const newInterviewQue = require('./routes/newInterviewQue');
const getCodingQue = require('./routes/getCodingQue');
const getInterviewQue = require('./routes/getInterviewQue');
const students = require('./routes/getAllStudents');
const deleteStu = require('./routes/deleteStudent');
const officers = require('./routes/getAllOfficers');


app.use("/placement", registerRoute);
app.use("/placement", loginRoute);
app.use("/placement", dashboard);
app.use("/placement", update);
app.use('/placement', newjob);
app.use('/placement', getjobdata);
app.use('/placement', deletejob);
app.use('/placement', applications);
app.use('/placement', findjobs);
app.use('/placement', getjobdatabyid);
app.use('/placement', updateApp);
app.use('/placement', newCodingQuestion);
app.use('/placement', newInterviewQue);
app.use('/placement', getCodingQue);
app.use('/placement', getInterviewQue);
app.use('/placement', students);
app.use('/placement', deleteStu);
app.use('/placement', officers);


app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("MongoDB connected")
    })
    .catch((err) => {
        console.log(err);
    });

app.listen(process.env.PORT, () => {
    console.log(`Server runnig on port ${process.env.PORT}`);
})