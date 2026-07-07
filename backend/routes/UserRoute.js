const express = require('express')
const router = express.Router()

const UserController = require('./../controllers/UserController')
const AuthMiddleware = require('./../middlewere/AuthMiddleware')

router.get('/', AuthMiddleware, UserController.getUser)
router.put('/update-profile', AuthMiddleware, UserController.updateProfile)

module.exports = router

