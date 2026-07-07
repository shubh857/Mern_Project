const UserSchema = require('./../models/UserSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const nodemailer = require('nodemailer')
const crypto = require('crypto')

const register = async (req, res) => {
    const { name, email, contact, password, confirm_password } = req.body
    try {
        if (!name || !email || !contact || !password || !confirm_password) {
            res.status(400).json({ msg: "All fields are required" })
        }
        else {
            const emailExist = await UserSchema.findOne({ email: email })
            if (emailExist) {
                res.status(400).json({ msg: "Email already exist" })
            }
            else {
                if (password === confirm_password) {
                    const hashpass = await bcrypt.hash(password, 10)
                    const data = new UserSchema({
                        name: name,   //here name: req.body.name but since we destructured so we can write only name here or we can write name once also coz name and name are same 
                        email: email,
                        contact: contact,
                        password: hashpass,   //since we stored password into hashpass so here we call hashpass 
                    })
                    const userCreated = await data.save()
                    res.status(201).json({ msg: "You have registered successfully", userCreated })
                }
                else {
                    res.status(400).json({ msg: "Password and confirm password should be same" })
                }
            }
        }
    }
    catch (error){
        res.status(500).json({ msg: 'Internal server error' })

    }

}

const login = async (req, res) => {
    try{
        const {email, password} = req.body

        if(!email || !password ) {
            return res.status(400).json({ msg: "All fields are required" })
        }

        const userExist = await UserSchema.findOne({ email: email })
        if(!userExist) {
            return res.status(400).json({ msg: "You are not a registered user" })
        }

        const isMatch = await bcrypt.compare(password, userExist.password)     //since in userExist we find email so we got email and also got the whole data of a user where it also have password so
        if(!isMatch) {
            return res.status(400).json({ msg: "Email or password is not valid" })
        }

        const token  = jwt.sign({id:userExist._id, email:userExist.email, role:userExist.role}, process.env.JWT_SECRET_KEY, {expiresIn:'24h'})
        res.status(200).json({ msg: "You have logged in", token, role:userExist.role})
    }
    catch(error) {
        res.status(500).json({ msg: "Unable to login" })
    }
}


//Create tranporter for nodemailer

const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: 'shubhampad123@gmail.com',
        pass: 'qclp meml wbun pgce'
    }
})

//Generate OTP
const generateOTP = () => {
    return crypto.randomInt(100000, 999999).toString()
}

//Generate OTP and send to user's email
const sendOTP = async (req, res) => {
    const { email } = req.body        //only email coz we need only email
    const user = await UserSchema.findOne({ email })

    if(!user) {
        return res.status(404).json({ msg: 'User not found' })
    }

    const otp = generateOTP()
    user.otp = otp                               //store top in userSchema
    user.otpExpiry = Date.now() + 15 * 60 * 1000 //OTP expires in 15 minutes
    // Save the updated user document with otp
    await user.save()    //save method to save in to database


    // Send OTP via mail
    const mailOptions = {
        from: 'shubhampad123@gmail.com',
        to: user.email,
        subject: 'Password Recovery OTP',
        text: `Your OTP for password recovery is ${otp}. It is valid for 15 minutes.`,
    } 

    transporter.sendMail(mailOptions, (error) => {
        if(error) {
            return res.status(500).json({ msg: 'Error sending OTP email', error })
        }
        res.status(200).json({ msg:'OTP sent to email' })
    })
}

const verifyOtp = async (req,res) => {
    const { email, otp } = req.body

    //Find user by email
    const user = await UserSchema.findOne({ email })

    if(!user) {
        return res.status(404).json({ msg: 'user not found' })
    }

    // Check if OTP is correct and not expired 
    if(user.otp !== otp) {
        return res.status(400).json({ msg:'Invalid OTP' })
    }

    const currentTime = Date.now()
    if(currentTime > user.otpExpiry) {
        return res.status(400).json({msg: 'OTP has expired' })
    }

    // If OTP is valid, clear OTP and otpExpiry, and respond with success
    user.otp = null
    user.otpExpiry = null
    await user.save()

    res.status(200).json({ msg:'OTP verified successfully' })
}

const resetPassword = async (req, res) => {
    const {email, newPassword, confirm_password } = req.body

    const user = await UserSchema.findOne({ email })

    if(!user) {
        return res.status(404).json({ msg: 'User not found' })
    }

    //Ensure the OTP has already been verifies by checking if it's cleared
    if(user.otp !== null || user.otpExpiry !== null) {
        return res.status(400).json({ msg: 'OTP verification required' })
    }
    if(newPassword !== confirm_password) {
        return res.status(400).json({ msg: 'Password do not match' })
    }
    try {
        const hashedPassword = await bcrypt.hash(newPassword, 10)

        // Save the new password
        user.password = hashedPassword
        await user.save()

        res.status(200).json({ msg: 'Password reset successfully' })
    }
    catch (error) {
        res.status(500).json({ msg: 'Error resetting password', error})
    }
} 

module.exports = { register, login, sendOTP, verifyOtp, resetPassword }