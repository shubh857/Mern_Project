const mongoose = require('mongoose')

const OrderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",              //got user id from the user table
        required: true
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    razorpay_order_id: {
        type: String,
        required: true
    },
    razorpay_payment_id: {
        type: String,
        default: null
    },
    razorpay_signature: {
        type: String,
        default: null
    },
    receipt: {
        type: String
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: "INR"
    },
    payment_method: {
        type: String,
        default: null
    },
    status: {
        type: String,
        enum: ["pending", "paid"],
        default: "pending"
    }
},
    {timestaps: true})

    const Order = new mongoose.model('Order', OrderSchema)
    module.exports = Order