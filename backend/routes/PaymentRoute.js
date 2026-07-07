const express = require('express')
const router = express.Router()

const PaymentController = require('./../controllers/PaymentController')

router.post('/verify-payment', (PaymentController.verifyPayment))

module.exports = router