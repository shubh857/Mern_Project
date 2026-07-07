const express = require('express')
const router = express.Router()

const AdminController = require('./../controllers/AdminController')
const AuthMiddleware = require('./../middlewere/AuthMiddleware')
const AdminMiddleware = require('./../middlewere/AdminMiddleware')

router.post('/add-product', AuthMiddleware, AdminMiddleware, AdminController.addProduct)
router.get('/users', AuthMiddleware, AdminMiddleware, AdminController.getUsers)
router.delete('/delete-product/:id', AuthMiddleware, AdminMiddleware, AdminController.deleteProduct)
router.put('/update-user/:id', AuthMiddleware, AdminMiddleware, AdminController.updateUser)
router.delete('/delete-user/:id', AuthMiddleware, AdminMiddleware, AdminController.deleteUser)
router.get('/user/:id', AuthMiddleware, AdminMiddleware, AdminController.getSingleUser)

module.exports = router