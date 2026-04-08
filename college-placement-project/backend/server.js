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