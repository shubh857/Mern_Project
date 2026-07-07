const ProductSchema = require('./../models/ProductSchema')

const getProducts = async (req, res) => {
    try {
        const product = await ProductSchema.find()
        if(!product.length) {
            return res.status(404).json({ msg: 'No products found'})
        }
        res.status(200).json({ product})
    }
    catch(error) {
        res.status(500).json({ msg: "Error fetching products"})
    }
}

const getOneProduct = async (req, res) => {
    try{
        const product = await ProductSchema.findById(req.params.id)
        if(!product) {
            return res.status(404).json({ msg: 'No single product found' })
        }
        res.status(200).json({ product })
    }
    catch(error) {
        res.status(500).json({ msg: 'Error finding single product' })
    }
}

module.exports = {getProducts, getOneProduct}