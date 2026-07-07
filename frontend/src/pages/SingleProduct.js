import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { toast } from 'react-toastify'

const SingleProduct = () => {

    const [thing, setThing] = useState({})
    const { id } = useParams()

    const { token, isAuth } = useContext(AuthContext)

    const getOne = async () => {
        try {
            const data = await fetch(`http://localhost:5000/api/product/${id}`)
            const res = await data.json()

            setThing(res.product)
        }
        catch (error) {
            console.log(error)
        }
    }
    getOne()

    //CREATE ORDER API

    const createOrder = async (productId) => {
        if (!isAuth) {
            toast.error('Please login first')
            return
        }
        try {
            const response = await fetch('http://localhost:5000/api/order/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ productId })
            })

            const data = await response.json()

            if (!response.ok) {
                toast.error(data.msg)
                return
            }
            toast.success(data.msg)
            return data.order    //from orderController
        }
        catch (error) {
            console.log(error)
        }
    }

    //VERIFY PAYMENT API

    const verifyPayment = async (paymentData) => {
        try{
            const response = await fetch('http://localhost:5000/api/payment/verify-payment', {
                method: 'POST',
                headers: {
                    'Content-Type' : 'application/json'
                },
                body: JSON.stringify(paymentData)
            })

            const data = await response.json()

            if(!response.ok) {
                toast.error(data.msg)
                return
            }
            toast.success(data.msg)
        }
        catch(error) {
            console.log(error)
        }
    }

    //BUTTON CLICK FUNCTION

    const handleGetProduct = async (productId) => {                                           //productid: which priduct you buy
        
        const order = await createOrder(productId)

        if(!order)
            return
        
        const options = {
            key: "rzp_test_T4yPBpj8weA6Q7",
            amount: order.amount,
            currency: order.currency,
            name: "MENSIQ",
            description: "Product Payment",
            order_id: order.id,

            handler: function (response) {        //handler key where anonymous function used

                const paymentData = {
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature
                }

                verifyPayment(paymentData)

            },

            theme: {
                color: "#D5B07C"
            }
        }

        const rzp = new window.Razorpay(options)           
        rzp.open()                                         
    }

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-8 offset-md-2 mt-5 ">
                        <div className="card get1">
                            <div className="card-body text-light p-4">
                                <div className="d-flex align-items-center single1">
                                    <div className="single2">
                                        <img className="single3" src={`http://localhost:5000/assets/${thing.product_image}`} alt="" height="auto" width="400px"></img>
                                    </div>
                                    <div className="ms-3">
                                        <h3 className="single5">{thing.product_name}</h3>
                                        <p className="single4">{thing.description}</p>
                                        <h5 className="single5">Price: ₹{thing.price}</h5>
                                        <button onClick={() => handleGetProduct(thing._id)} className="btn cart btn-danger mt-3 me-3">Buy Now</button>
                                        <button className="btn cart2 mt-3 me-3 text-warning">Add To Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SingleProduct