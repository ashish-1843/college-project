const mongoose = require('mongoose');

const officerSchema = new mongoose.Schema({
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
    clgid : {
        type: Number,
        required: true
    },
    department : {
        type:String,
        required : true
    }
});

module.exports = mongoose.model('Officer', officerSchema);