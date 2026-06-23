const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    middleName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    department: {
        type:String,
        required : true
    },
    class: {
        type: String,
        required: true
    },
    year: {
        type: String,
        required: true
    },
    backlog: {
        type: Number,
        required: true
    },
    cgpa: {
        type: Number,
        required: true
    },
    urn: {
        type: Number,
        required: true
    },
    resume:{
        type:String,
        file: Buffer,
        contentType : String,
        required : true
    }
});

module.exports = mongoose.model("Student", studentSchema);