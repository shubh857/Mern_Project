const express = require('express')
const router = express.Router()

const ProductController = require('./../controllers/ProductController')

router.get('/', ProductController.getProducts)
router.get('/:id', ProductController.getOneProduct )

module.exports = router