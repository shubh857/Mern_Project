const express = require('express')
const router = express.Router()
const AuthController = require('./../controllers/AuthController')

router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.post('/send-otp', AuthController.sendOTP)
router.post('/verify-otp', AuthController.verifyOtp)
router.post('/reset-password', AuthController.resetPassword)

module.exports = router