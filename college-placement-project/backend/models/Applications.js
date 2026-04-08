const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    studentId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Student",
        required : true
    },
    jobId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Job",
        required : true
    },
    appliedDate : {
        type : Date,
        default : Date.now
    },
    status : {
        type : String,
        enum : ["Pending", "Accepted", "Rejected"],
        default : "Pending"
    }
});

module.exports = mongoose.model("Application", applicationSchema);