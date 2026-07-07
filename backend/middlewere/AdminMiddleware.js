const AdminMiddleware = (req, res, next) => {
    try{
        if(req.user.role !== 'admin'){
            return res.status(400).json({ msg: 'Access denied. Admins Only' })
        }
        next()
    }
    catch(error){
        return res.status(400).json({ msg: 'Unauthorised Access' })
    }
}

module.exports = AdminMiddleware