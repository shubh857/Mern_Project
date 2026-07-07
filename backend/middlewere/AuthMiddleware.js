const jwt = require('jsonwebtoken')

const AuthMiddleware = (req, res, next) => {
    try{
        const token = req.headers.authorization?.split(' ')[1]
        if(!token){
            return res.status(400).json({ msg: 'No token provided' })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.user = decoded    //{id , email, role}
        next()
    }
    catch(error){
        res.status(400).json({ msg: 'Invalid or expired token' })
    }
}

module.exports = AuthMiddleware