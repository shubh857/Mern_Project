import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { AuthContext } from '../../context/AuthContext'

const ManageProduct = () => {

    const [product, setProduct] = useState([])

    const {token, role, isAuth} = useContext(AuthContext) 

    const getProduct = async() => {
        try {
            const data = await fetch('http://localhost:5000/api/product')
            const res = await data.json()
            console.log(res)
            setProduct(res.product)
        }
        catch(error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getProduct()
    }, [])

    const deleteProduct = async (id) => {
        if(!isAuth) {
            toast.error('Please login first')
            return
        }
        if(role !== 'admin') {
            toast.error('Access denied')
            return
        }
        try {
            const item = await fetch(`http://localhost:5000/api/admin/delete-product/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const res = await item.json()
            // console.log(res)
            if(!item.ok) {
                toast.error(res.msg)
                return
            }
            toast.success(res.msg)
            getProduct()
        }
        catch (error) {
            console.log(error)
        }
    }

  return (
    <>
    <table className='table table-bordered text-center tableuser'>
        <thead>
            <th>S.no</th>
            <th>Product name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Image</th>
            <th>Action</th>
        </thead>
        <tbody>
        {
            product.map((value,index,array) => {
                return <tr key={index}>
                    <td>{index+1}</td>
                    <td>{value.product_name}</td>
                    <td>{value.description}</td>
                    <td>₹{value.price}</td>
                    <td><img src={`http://localhost:5000/assets/${value.product_image}`} alt='' height="80px" width="150px" /></td>
                    <td>
                        <button onClick={() => deleteProduct(value._id)} className='btn btn-danger'>Delete</button>
                    </td>
                </tr>
            })
        }
        </tbody>
    </table>
    </>
  )
}

export default ManageProduct