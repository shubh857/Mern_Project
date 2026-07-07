import React, { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

const AddProduct = () => {

    const [productName, setProductName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState()
    const [productImage, setProductImage] = useState(null)

    const {token, role, isAuth} = useContext(AuthContext)


    const file = useRef()

    const handleSubmit = async (e) => {
        e.preventDefault()

        if(!isAuth){ 
            toast.error('Please login first')
            return
        }
        if(role !== 'admin') {
            toast.error('Access denied')
            return
        }

        const formData = new FormData()
        formData.append('product_name', productName)
        formData.append('description', description)
        formData.append('price', price)

        if(productImage) {
            formData.append('product_image', productImage)
        }

        try {
            const data = await fetch('http://localhost:5000/api/admin/add-product', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            })

            const res = await data.json()

            if (!data.ok) {
                toast.error(res.msg)
                return
            }

            toast.success(res.msg)
            setProductName('')
            setDescription('')
            setPrice('')
            setProductImage(null)
            file.current.value = ''   //for selected file
        }
        catch (error) {
            toast.error('Unable to add product')
        }

    }

    return <>
        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <form onSubmit={handleSubmit} encType="multipart/form-data" className="add1 p-5 pt-3 mb-5 addproduct">

                <h3 className="ap2 text-center mb-4">ADD PRODUCT</h3>
                <label className="form-label text-light">Product Name</label>
                <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} required className="form-control add2" placeholder="Enter product name" />
                <label className="form-label text-light">Description</label>
                <textarea className="form-control add2" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required placeholder="Enter description"></textarea>
                <label className="form-label text-light">Price</label>
                <input type="text" className="form-control add2" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="Enter price" />
                <label className="form-label text-light">Image</label>
                <input type="file" ref={file} onChange={(e) => setProductImage(e.target.files[0])} className="form-control add2" />
                <div className="text-center mt-4">
                    <button className="btn btn-warning px-4" type="submit" value="Add Product">
                        Submit
                    </button>
                </div>

            </form>

        </div>
    </>
}

export default AddProduct
