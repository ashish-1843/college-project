const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true
    },
    jobLevel: {
        type: String,
        required : true
    },
    jobLocation : {
        type : String,
        required : true
    },
    jobType: {
        type: String,
        required: true
    },
    jobRole: {
        type: String,
        required: true
    },
    jobDescription: {
        type: String,
        required: true
    },
    package: {
        type: String,
        required: true
    },
    requireSkills: {
        type: [String],
        required: true
    },
    jobResponsibility :{
        type : String,
        required : true
    },
    createdDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Job', jobSchema);