const ProductSchema = require('./../models/ProductSchema')
const path = require('path')  //already given no need to install 
const filePath = path.join(__dirname, '..', 'assets')
const fs = require('fs')  //given
const User = require('../models/UserSchema')

const addProduct = async (req, res) => {

    try {
        const { product_name, description, price } = req.body
        const product_image = req.files && req.files.product_image ? req.files.product_image : null

        if (!product_name || !description || !price) {
            return res.status(400).json({ msg: 'All fields are required' })
        }

        let imageName = ''
        if (product_image) {
            imageName = Date.now() + '_' + product_image.name
            await product_image.mv(path.join(filePath, imageName))
        }

        const data = new ProductSchema({
            product_name,
            description,
            price,
            product_image: imageName
        })

        const productCreated = await data.save()
        res.status(201).json({ msg: 'Product Added', productCreated })
    }
    catch (error) {
        res.status(500).json({ msg: 'Error in adding product' })
    }
}

const getUsers = async (req, res) => {
    try {
        const user = await User.find().select("-password")
        if (!user.length) {
            res.status(404).json({ msg: 'Users not found' })
        }
        res.status(200).json({ msg: 'Users found', user })
    }
    catch (error) {
        res.status(500).json({ msg: 'Error finding users' })
    }
}

const getSingleUser = async (req, res) => {
    try{
        const { id } = req.params
        const user = await User.findById(id).select('-password')
        if(!user) {
            return res.status(404).json({ msg: 'User not found' })
        }
        res.status(200).json({ user})
    }
    catch (error) {
        res.status(500).json({ msg:'Error in finding user' })
    }
} 

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        const existing_id = await ProductSchema.findById(id)
        if (!existing_id) {
            return res.status(404).json({ msg: 'Product not found' })

        }
        //delete image from assets folder
        if (existing_id.product_image) {
            const imagePath = path.join(filePath, existing_id.product_image)
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath)
            }
        }
        await ProductSchema.findByIdAndDelete(id)
        res.status(200).json({ msg: 'Product deleted successfully' })
    }
    catch (error) {
        res.status(500).json({ msg: 'Error in deleting product' })
    }
}

const updateUser = async (req, res) => {
    const { id } = req.params
    const { name, contact } = req.body

    try {
        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({ msg: 'User not found' })
        }
        const updatedUser = await User.findByIdAndUpdate(id, { name, contact }, { new: true })
        res.status(200).json({ msg: 'User updated', updatedUser })
    }
    catch (error) {
        res.status(500).json({ msg: 'Error in updating user', error })
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params

        const existedUser = await User.findById(id)
        if (!existedUser) {
            return res.status(404).json({ msg: 'User not found' })
        }
        await User.findByIdAndDelete(id)
        res.status(200).json({ msg: 'User deleted Successfully' })
    }
    catch (error) {
        res.status(500).json({ msg: 'Error in deleting User' })
    }


}

module.exports = { addProduct, getUsers, deleteProduct, updateUser, deleteUser, getSingleUser }

// 4100 2800 0000 1007