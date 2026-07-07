const express = require('express')
const router = express.Router()

const OrderController = require('./../controllers/OrderController')
const AuthMiddleware = require('./../middlewere/AuthMiddleware')

router.post('/create-order', AuthMiddleware, OrderController.createOrder)

module.exports = router