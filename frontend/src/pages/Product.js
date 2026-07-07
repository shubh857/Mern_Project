import React, { useContext, useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Product = () => {

  const [data, setData] = useState([])


  const navigate = useNavigate()

  const getProduct = async () => {

    try {
      const item = await fetch('http://localhost:5000/api/product')
      const res = await item.json()
      console.log(res)
      setData(res.product)
    }
    catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getProduct()
  }, [])


 
  return (
    <>
      <div className='container-fluid mt-3'>
        <div className='row'>
          {
            data.map((value, array) => {
              return <div className='col-md-3 mb-5'>
                <div className='card product1'>
                  <div className='card-body text-center prod2'>
                    <img src={`http://localhost:5000/assets/${value.product_image}`} alt='' height="200px" width="100%" />
                    <h5 className='name mt-3'>{value.product_name}</h5>
                    <h6 className='price'>Price: ₹{value.price}</h6>
                    <button className='btn btn-danger' onClick={() => navigate(`/product/${value._id}`)}>View Details</button>
                  </div>
                </div>
              </div>
            })
          }
        </div>

      </div>

    </>
  )
}

export default Product