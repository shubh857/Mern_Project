const OrderSchema = require('./../models/OrderSchema')
const Razorpay = require('razorpay')
const crypto = require('crypto')

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

const verifyPayment = async (req, res) => {
    try {

        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

        //CREATE EXPECTED SIGNATURE

        const body = razorpay_order_id + "|" + razorpay_payment_id

        const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(body).digest("hex")

        if (expectedSignature === razorpay_signature) {

            //FETCH PAYMENT DETAILS FROM RAZORPAY

            const payment = await razorpay.payments.fetch(razorpay_payment_id)   //got metod from razorpay

            //UPDATE ORDER ID IN BATABASE
            const order = await OrderSchema.findOneAndUpdate(
                { razorpay_order_id },
                {
                    razorpay_payment_id,
                    razorpay_signature,
                    payment_method: payment.method,  //store method
                    status: "paid"
                },
                { new : true }    //return updated data
            )
            return res.json({ msg: 'Payment verified successfully', payment_method: payment.method, order })
        }
        else{
            return res.status(400).json({ msg: 'Invalid signature' })
        }
    }
    catch (error) {
        res.status(500).json({ msg: 'Payment varification failed' })
    }
}

module.exports = { verifyPayment }