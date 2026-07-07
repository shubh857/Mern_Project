const ProductSchema = require("./../models/ProductSchema")
const OrderSchema = require("./../models/OrderSchema")
const Razorpay = require("razorpay")

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

const createOrder = async (req, res) => {
    try{
        const {productId} = req.body   
        const userId = req.user.id         //from middleware

        const product = await ProductSchema.findById(productId)

        if(!product) {
            return res.status(404).json({msg:"Product not found"})
        }

        //Generate receipt
        const receipt = "receipt_" + Date.now()

        //create Razorpay order
        const options = {
            amount: product.price * 100, //Razorpay uses paise
            currency: "INR",
            receipt: receipt
        }

        const razorpayOrder = await razorpay.orders.create(options)

        const newOrder = await OrderSchema({
            userId,
            productId,
            razorpay_order_id: razorpayOrder.id,
            receipt,
            amount: product.price,
        })

        await newOrder.save()
        res.status(200).json({msg: 'Order created successfully', order: razorpayOrder, dbOrder: newOrder})
    }
    catch(error) {
        // console.log(error)
        res.status(500).json({msg: 'Error creating order'})
    }
}

module.exports = {createOrder}