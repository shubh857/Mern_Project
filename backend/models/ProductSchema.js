const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    product_name: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true
    },
    price: {
        type: Number,
        require: true
    },
    product_image: {
        type: String
    }
})
 const Product = new mongoose.model('Product', ProductSchema)

 module.exports = Product