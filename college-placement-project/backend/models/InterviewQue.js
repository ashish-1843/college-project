const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
    companyName :{
        type :String,
        required : true
    },
    question : {
        type :String,
        required : true
    },
    type : {
        type :String,
        required : true
    },
    year:{
        type : String,
        required : true
    },
    link : {
        type : String
    }
});

module.exports = mongoose.model("InterviewQue", interviewSchema);
