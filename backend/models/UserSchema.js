const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    contact: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
        // select: false
    },
    role : {
        type: String,
        enum: ["user", "admin"], 
        default: "user"
    },
    otp: {
        type: String
    },
    otpExpiry: {
        type: Date
    }
})

const User = new mongoose.model('User', UserSchema)  //Model

module.exports = User