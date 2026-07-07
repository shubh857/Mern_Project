const UserSchema = require('./../models/UserSchema')

const getUser = async (req, res) => {
    try{
        const user = await UserSchema.findById(req.user.id).select('-password')      //req.user is got from AuthMiddleware

        if(!user) {
            return res.status(404).json({ msg: 'User not found' })
        }
        res.status(200).json({ user })
    }
    catch(error) {
        res.status(400).json({ msg: 'Unable to fetch profile' })
    }
}

const updateProfile = async (req, res) => {
    try{
        const { name, contact } = req.body      //email is not changable

        const updateUser = await UserSchema.findByIdAndUpdate(
            req.user.id,
            { name, contact },
            {new: true}
        ).select('-password')

        res.status(200).json({ msg: 'Profile Updated', user: updateUser })
    }
    catch (error) {
        res.status(400).json({ msg: 'Unable to update profile' })
    }
}


module.exports = {getUser, updateProfile}